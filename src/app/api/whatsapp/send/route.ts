import { NextResponse } from "next/server";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

export interface SendWhatsAppRequest {
  to: string;
  text: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<SendWhatsAppRequest>;

    if (!body.to || !body.text) {
      return NextResponse.json(
        { ok: false, message: "Missing required fields: to and text." },
        { status: 400 },
      );
    }

    const result = await sendWhatsAppMessage({
      to: body.to,
      text: body.text,
    });

    return NextResponse.json({ ok: true, result });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to send WhatsApp message." },
      { status: 500 },
    );
  }
}
