import { NextResponse } from "next/server";

export interface CheckoutCallbackPayload {
  merchantId: string;
  transactionId: string;
  merchantTransactionId: string;
  amount: number;
  status: "SUCCESS" | "FAILURE" | "PENDING";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<CheckoutCallbackPayload>;

    return NextResponse.json({
      ok: true,
      received: true,
      status: body.status ?? "PENDING",
      merchantTransactionId: body.merchantTransactionId ?? null,
      transactionId: body.transactionId ?? null,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to process payment callback." },
      { status: 500 },
    );
  }
}
