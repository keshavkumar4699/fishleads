import { NextResponse } from "next/server";
import { buildPhonePeCheckoutRequest } from "@/lib/phonepe";

export interface CheckoutPayload {
  amount: number;
  currency: string;
  customerName: string;
  orderId: string;
  businessId: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<CheckoutPayload>;

    if (
      !body.amount ||
      !body.currency ||
      !body.orderId ||
      !body.businessId ||
      !body.customerName
    ) {
      return NextResponse.json(
        { ok: false, message: "Missing required checkout fields." },
        { status: 400 },
      );
    }

    const checkout = buildPhonePeCheckoutRequest({
      amount: Number(body.amount),
      customerName: body.customerName,
      businessId: body.businessId,
      orderId: body.orderId,
    });

    return NextResponse.json({
      ok: true,
      checkoutId: `checkout_${Date.now()}`,
      amount: body.amount,
      currency: body.currency,
      status: "pending",
      data: checkout,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to create checkout." },
      { status: 500 },
    );
  }
}
