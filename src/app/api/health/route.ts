import { NextResponse } from "next/server";
import type { HealthResponse } from "@/types/api";

export async function GET() {
  const response: HealthResponse = {
    status: "ok",
    service: "fishleads",
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(response);
}
