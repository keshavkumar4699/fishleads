import { NextResponse } from "next/server";
import { getAvailableCalendarSlots } from "@/lib/calendar";

export interface AvailabilityQuery {
  businessId: string;
  service: string;
  from: string;
  to: string;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const businessId = searchParams.get("businessId");
  const service = searchParams.get("service");
  const from = searchParams.get("from");
  const to = searchParams.get("to");

  if (!businessId || !service || !from || !to) {
    return NextResponse.json(
      { ok: false, message: "businessId, service, from, and to are required." },
      { status: 400 },
    );
  }

  const slots = await getAvailableCalendarSlots(businessId, service, from, to);

  return NextResponse.json({ ok: true, data: slots });
}
