export interface BusinessOnboardingPayload {
  businessName: string;
  ownerName: string;
  email: string;
  phoneNumber: string;
  serviceType: string;
  website?: string;
  timezone: string;
  whatsappNumber?: string;
}

export interface BusinessOnboardingResponse {
  ok: boolean;
  businessId?: string;
  message: string;
}
