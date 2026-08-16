import { NextResponse } from "next/server";
import { buildPhonePeCheckoutRequest } from "@/lib/phonepe";
import type { PaymentRequest, PaymentResponse } from "@/types/api";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<PaymentRequest>;

    if (
      !body.businessId ||
      !body.customerName ||
      !body.amount ||
      !body.currency
    ) {
      return NextResponse.json(
        {
          ok: false,
          paymentId: "",
          status: "pending",
          message: "Missing required payment information.",
        } satisfies PaymentResponse,
        { status: 400 },
      );
    }

    const paymentId = `pay_${Date.now()}`;
    const checkout = buildPhonePeCheckoutRequest({
      amount: Number(body.amount),
      customerName: body.customerName,
      businessId: body.businessId,
      orderId: paymentId,
    });

    const response: PaymentResponse = {
      ok: true,
      paymentId,
      status: "pending",
      checkoutUrl: `${checkout.baseUrl}?merchantId=${checkout.payload.merchantId}`,
      message: `Payment link ready for ${body.customerName}.`,
    };

    return NextResponse.json({
      ...response,
      data: checkout,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        paymentId: "",
        status: "pending",
        message: "Unable to create payment link.",
      } satisfies PaymentResponse,
      { status: 500 },
    );
  }
}
