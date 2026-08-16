import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "Google OAuth callback route ready for integration.",
  });
}
