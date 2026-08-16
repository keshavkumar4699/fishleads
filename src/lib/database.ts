import { getSupabaseClient } from "@/lib/supabase";

export interface BusinessSummary {
  totalLeads: number;
  bookedToday: number;
  totalRevenue: number;
  avgResponseTime: string;
}

export interface LeadListItem {
  id: string;
  customer_name: string | null;
  phone_number: string;
  source: "whatsapp" | "call";
  status: "new" | "contacted" | "booked" | "closed";
  next_action: string | null;
  confidence: number | null;
  created_at: string;
}

export async function getBusinessSummary(
  businessId: string,
): Promise<BusinessSummary> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return {
      totalLeads: 0,
      bookedToday: 0,
      totalRevenue: 0,
      avgResponseTime: "< 30s",
    };
  }

  const { count: totalLeads } = await supabase
    .from("leads")
    .select("id", { count: "exact", head: true })
    .eq("business_id", businessId);

  const { count: bookedToday } = await supabase
    .from("appointments")
    .select("id", { count: "exact", head: true })
    .eq("business_id", businessId)
    .gte("start_time", new Date().toISOString());

  const { data: revenueData } = await supabase
    .from("payments")
    .select("amount")
    .eq("business_id", businessId)
    .eq("status", "paid");

  const totalRevenue = (revenueData ?? []).reduce(
    (sum, item) => sum + Number(item.amount ?? 0),
    0,
  );

  return {
    totalLeads: totalLeads ?? 0,
    bookedToday: bookedToday ?? 0,
    totalRevenue,
    avgResponseTime: "< 30s",
  };
}

export async function getRecentLeads(
  businessId: string,
  limit = 10,
): Promise<LeadListItem[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from("leads")
    .select(
      "id, customer_name, phone_number, source, status, next_action, confidence, created_at",
    )
    .eq("business_id", businessId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error || !data) {
    return [];
  }

  return data as LeadListItem[];
}
