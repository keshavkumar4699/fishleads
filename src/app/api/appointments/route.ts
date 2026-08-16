import { NextResponse } from "next/server";
import { createCalendarEvent, getAvailableCalendarSlots } from "@/lib/calendar";
import { getSupabaseClient } from "@/lib/supabase";
import type { AppointmentRequest, AppointmentResponse } from "@/types/api";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<AppointmentRequest>;

    if (
      !body.businessId ||
      !body.customerName ||
      !body.phoneNumber ||
      !body.service ||
      !body.startTime
    ) {
      return NextResponse.json(
        {
          ok: false,
          appointmentId: "",
          status: "pending",
          message: "Missing required booking details.",
        } satisfies AppointmentResponse,
        { status: 400 },
      );
    }

    const startDate = new Date(body.startTime);
    const endDate = new Date(startDate.getTime() + 60 * 60 * 1000);
    const slots = await getAvailableCalendarSlots(
      body.businessId,
      body.service,
      startDate.toISOString(),
      endDate.toISOString(),
    );

    const isAvailable = slots.some(
      (slot) => slot.available && slot.start === startDate.toISOString(),
    );

    if (!isAvailable) {
      return NextResponse.json(
        {
          ok: false,
          appointmentId: "",
          status: "pending",
          message: "The selected time is no longer available.",
        } satisfies AppointmentResponse,
        { status: 409 },
      );
    }

    const calendarResult = await createCalendarEvent({
      customerName: body.customerName,
      phoneNumber: body.phoneNumber,
      service: body.service,
      startTime: body.startTime,
      endTime: endDate.toISOString(),
      timezone: body.timezone ?? "UTC",
    });

    const supabase = getSupabaseClient();
    const appointmentId = `appt_${Date.now()}`;

    if (supabase) {
      const { error } = await supabase.from("appointments").insert({
        business_id: body.businessId,
        customer_name: body.customerName,
        phone_number: body.phoneNumber,
        service: body.service,
        start_time: body.startTime,
        timezone: body.timezone ?? "UTC",
        status: "confirmed",
      });

      if (error) {
        console.error("Failed to save appointment", error.message);
      }
    }

    const response: AppointmentResponse = {
      ok: true,
      appointmentId,
      status: "confirmed",
      message: calendarResult.fallback
        ? `Appointment for ${body.customerName} has been reserved for ${body.startTime}.`
        : `Appointment for ${body.customerName} has been created in Google Calendar for ${body.startTime}.`,
    };

    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      {
        ok: false,
        appointmentId: "",
        status: "pending",
        message: "Unable to create appointment.",
      } satisfies AppointmentResponse,
      { status: 500 },
    );
  }
}
