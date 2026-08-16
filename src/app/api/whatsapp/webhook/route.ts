import { NextRequest, NextResponse } from "next/server";
import type { WhatsAppWebhookPayload } from "@/types/api";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const expectedToken =
    process.env.META_WHATSAPP_VERIFY_TOKEN ?? "fishleads-dev-token";

  if (mode === "subscribe" && token === expectedToken && challenge) {
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<WhatsAppWebhookPayload>;

    if (!payload.entry || !Array.isArray(payload.entry)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const message = payload.entry
      .flatMap((entry) => entry.changes ?? [])
      .flatMap((change) => change.value?.messages ?? [])
      .find((item) => item?.type === "text");

    const response = {
      ok: true,
      received: true,
      messageId: message?.id ?? null,
      from: message?.from ?? null,
      text: message?.text?.body ?? null,
    };

    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid webhook payload" },
      { status: 400 },
    );
  }
}
