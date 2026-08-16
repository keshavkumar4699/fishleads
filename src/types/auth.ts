export interface SignInPayload {
  email: string;
  password: string;
}

export interface SignUpPayload {
  email: string;
  password: string;
  fullName: string;
  businessName: string;
}

export interface AuthSession {
  id: string;
  email: string;
  fullName: string;
  businessName?: string;
}
