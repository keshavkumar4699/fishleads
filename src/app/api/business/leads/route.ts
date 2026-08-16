import { NextResponse } from "next/server";
import { getRecentLeads } from "@/lib/database";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const businessId = searchParams.get("businessId");

  if (!businessId) {
    return NextResponse.json(
      { ok: false, message: "businessId is required." },
      { status: 400 },
    );
  }

  const leads = await getRecentLeads(businessId, 20);

  return NextResponse.json({ ok: true, data: leads });
}
