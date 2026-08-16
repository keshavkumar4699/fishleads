import { NextResponse } from "next/server";
import { createCalendarEvent } from "@/lib/calendar";

export interface GoogleCalendarEventPayload {
  customerName: string;
  phoneNumber: string;
  service: string;
  startTime: string;
  endTime: string;
  timezone?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<GoogleCalendarEventPayload>;

    if (
      !body.customerName ||
      !body.phoneNumber ||
      !body.service ||
      !body.startTime ||
      !body.endTime
    ) {
      return NextResponse.json(
        { ok: false, message: "Missing required calendar event fields." },
        { status: 400 },
      );
    }

    const result = await createCalendarEvent({
      customerName: body.customerName,
      phoneNumber: body.phoneNumber,
      service: body.service,
      startTime: body.startTime,
      endTime: body.endTime,
      timezone: body.timezone ?? "UTC",
    });

    return NextResponse.json({ ok: true, data: result });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to create calendar event." },
      { status: 500 },
    );
  }
}
