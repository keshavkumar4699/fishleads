import { NextResponse } from "next/server";
import { analyzeLeadIntent } from "@/lib/ai";
import { saveLeadRecord } from "@/lib/supabase";
import type { LeadIntakePayload, LeadIntakeResponse } from "@/types/api";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<LeadIntakePayload>;

    if (!body.businessId || !body.phoneNumber || !body.message) {
      return NextResponse.json(
        {
          ok: false,
          summary:
            "Missing required fields: businessId, phoneNumber, or message.",
          nextAction: "queue",
        } satisfies LeadIntakeResponse,
        { status: 400 },
      );
    }

    const payload: LeadIntakePayload = {
      businessId: body.businessId,
      customerName: body.customerName,
      phoneNumber: body.phoneNumber,
      message: body.message,
      source: body.source ?? "whatsapp",
    };

    const analysis = await analyzeLeadIntent(payload);

    await saveLeadRecord({
      businessId: payload.businessId,
      customerName: payload.customerName,
      phoneNumber: payload.phoneNumber,
      source: payload.source,
      message: payload.message,
      nextAction: analysis.nextAction,
      confidence: analysis.confidence,
    });

    return NextResponse.json({
      ...analysis,
      summary:
        analysis.summary ||
        `Lead from ${payload.phoneNumber} queued for ${payload.source} follow-up.`,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        summary: "Unable to process inbound lead.",
        nextAction: "queue",
      } satisfies LeadIntakeResponse,
      { status: 500 },
    );
  }
}
