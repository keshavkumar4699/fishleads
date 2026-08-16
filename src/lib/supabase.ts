import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key =
    process.env.SUPABASE_ANON_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    return null;
  }

  if (!client) {
    client = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  return client;
}

export async function saveLeadRecord(payload: {
  businessId: string;
  customerName?: string;
  phoneNumber: string;
  source: "whatsapp" | "call";
  message: string;
  nextAction: string;
  confidence?: number;
}) {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase.from("leads").insert({
    business_id: payload.businessId,
    customer_name: payload.customerName ?? "Unknown",
    phone_number: payload.phoneNumber,
    source: payload.source,
    message: payload.message,
    status: "new",
    next_action: payload.nextAction,
    confidence: payload.confidence ?? 0.7,
  });

  if (error) {
    console.error("Failed to save lead", error.message);
    return null;
  }

  return data;
}

export interface BusinessProfile {
  id: string;
  business_name: string;
  owner_name?: string;
  phone_number?: string;
  service_type?: string;
  created_at?: string;
}

export interface LeadRecord {
  id?: string;
  business_id: string;
  customer_name?: string;
  phone_number: string;
  source: "whatsapp" | "call";
  message: string;
  status: "new" | "contacted" | "booked" | "closed";
  next_action?: string;
  confidence?: number;
  created_at?: string;
}
