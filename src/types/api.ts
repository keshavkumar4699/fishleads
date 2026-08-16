export interface HealthResponse {
  status: "ok";
  service: string;
  timestamp: string;
}

export interface LeadIntakePayload {
  businessId: string;
  customerName?: string;
  phoneNumber: string;
  message: string;
  source: "whatsapp" | "call";
}

export interface LeadIntakeResponse {
  ok: boolean;
  summary: string;
  nextAction: "book" | "follow_up" | "queue";
  confidence?: number;
}

export interface WhatsAppWebhookPayload {
  object?: string;
  entry: Array<{
    id?: string;
    changes: Array<{
      field: string;
      value?: {
        metadata?: {
          display_phone_number?: string;
          phone_number_id?: string;
        };
        messages?: Array<{
          from?: string;
          id?: string;
          text?: {
            body?: string;
          };
          type?: string;
          timestamp?: string;
        }>;
      };
    }>;
  }>;
}

export interface AppointmentRequest {
  businessId: string;
  customerName: string;
  phoneNumber: string;
  service: string;
  startTime: string;
  timezone?: string;
}

export interface AppointmentResponse {
  ok: boolean;
  appointmentId: string;
  status: "confirmed" | "pending";
  message: string;
}

export interface PaymentRequest {
  businessId: string;
  customerName: string;
  amount: number;
  currency: string;
  appointmentId?: string;
}

export interface PaymentResponse {
  ok: boolean;
  paymentId: string;
  status: "pending" | "paid";
  checkoutUrl?: string;
  message: string;
}
