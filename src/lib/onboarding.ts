import { getSupabaseClient } from "@/lib/supabase";
import type {
  BusinessOnboardingPayload,
  BusinessOnboardingResponse,
} from "@/types/onboarding";

export async function createBusinessProfile(
  payload: BusinessOnboardingPayload,
): Promise<BusinessOnboardingResponse> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return {
      ok: false,
      message: "Supabase is not configured.",
    };
  }

  const { data, error } = await supabase
    .from("businesses")
    .insert({
      business_name: payload.businessName,
      owner_name: payload.ownerName,
      phone_number: payload.phoneNumber,
      service_type: payload.serviceType,
      website: payload.website ?? null,
      timezone: payload.timezone,
    })
    .select("id")
    .single();

  if (error || !data) {
    return {
      ok: false,
      message: error?.message ?? "Unable to create business profile.",
    };
  }

  return {
    ok: true,
    businessId: data.id,
    message: "Business profile created successfully.",
  };
}
