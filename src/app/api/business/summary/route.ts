import { NextResponse } from "next/server";
import { getBusinessSummary } from "@/lib/database";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const businessId = searchParams.get("businessId");

  if (!businessId) {
    return NextResponse.json(
      { ok: false, message: "businessId is required." },
      { status: 400 },
    );
  }

  const summary = await getBusinessSummary(businessId);

  return NextResponse.json({ ok: true, data: summary });
}
