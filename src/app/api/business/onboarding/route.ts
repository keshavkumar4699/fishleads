import { NextResponse } from "next/server";
import { createBusinessProfile } from "@/lib/onboarding";
import type { BusinessOnboardingPayload } from "@/types/onboarding";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<BusinessOnboardingPayload>;

    if (
      !body.businessName ||
      !body.ownerName ||
      !body.email ||
      !body.phoneNumber ||
      !body.serviceType ||
      !body.timezone
    ) {
      return NextResponse.json(
        { ok: false, message: "All required profile fields must be provided." },
        { status: 400 },
      );
    }

    const result = await createBusinessProfile({
      businessName: body.businessName,
      ownerName: body.ownerName,
      email: body.email,
      phoneNumber: body.phoneNumber,
      serviceType: body.serviceType,
      website: body.website,
      timezone: body.timezone,
      whatsappNumber: body.whatsappNumber,
    });

    if (!result.ok) {
      return NextResponse.json(result, { status: 400 });
    }

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to save business onboarding details." },
      { status: 500 },
    );
  }
}
