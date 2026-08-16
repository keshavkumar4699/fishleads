import crypto from "crypto";

export interface PhonePePaymentRequest {
  merchantId: string;
  merchantTransactionId: string;
  merchantUserId: string;
  amount: number;
  redirectUrl: string;
  redirectMode: "POST";
  callbackUrl: string;
  paymentInstrument: {
    type: "PAY_PAGE";
  };
}

export interface PhonePeCheckoutResponse {
  merchantTransactionId: string;
  amount: number;
  currency: string;
  redirectUrl: string;
  payload: Record<string, unknown>;
  checksum: string;
  baseUrl: string;
}

export function generateMerchantTransactionId(prefix = "fishleads") {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function generatePhonePeChecksum(payload: Record<string, unknown>) {
  const saltKey = process.env.PHONEPE_SALT_KEY ?? "testSaltKey";
  const payloadString = JSON.stringify(payload);
  const sha256Payload = crypto
    .createHash("sha256")
    .update(payloadString)
    .digest("hex");
  return crypto
    .createHash("sha256")
    .update(`/pg/v1/pay${saltKey}###${sha256Payload}`)
    .digest("hex");
}

export function buildPhonePeCheckoutRequest(input: {
  amount: number;
  customerName: string;
  businessId: string;
  orderId?: string;
  callbackUrl?: string;
}): PhonePeCheckoutResponse {
  const merchantId = process.env.PHONEPE_MERCHANT_ID ?? "TEST_MERCHANT_ID";
  const merchantUserId = `${input.businessId}_${input.customerName}`.replace(
    /[^a-zA-Z0-9_]/g,
    "_",
  );
  const merchantTransactionId =
    input.orderId ?? generateMerchantTransactionId();
  const redirectUrl = `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/checkout/success`;
  const callbackUrl =
    input.callbackUrl ??
    `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/api/checkout/callback`;
  const amountInPaise = Math.round(input.amount * 100);

  const payload: PhonePePaymentRequest = {
    merchantId,
    merchantTransactionId,
    merchantUserId,
    amount: amountInPaise,
    redirectUrl,
    redirectMode: "POST",
    callbackUrl,
    paymentInstrument: {
      type: "PAY_PAGE",
    },
  };

  const checksum = generatePhonePeChecksum(
    payload as unknown as Record<string, unknown>,
  );

  return {
    merchantTransactionId,
    amount: amountInPaise,
    currency: "INR",
    redirectUrl,
    payload: payload as unknown as Record<string, unknown>,
    checksum,
    baseUrl:
      process.env.PHONEPE_BASE_URL ??
      "https://api-preprod.phonepe.com/apis/pg-sandbox/pg/v1/pay",
  };
}
