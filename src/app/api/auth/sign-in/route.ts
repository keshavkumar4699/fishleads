import { NextResponse } from "next/server";
import { signInWithEmail } from "@/lib/auth";
import type { SignInPayload } from "@/types/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<SignInPayload>;

    if (!body.email || !body.password) {
      return NextResponse.json(
        { ok: false, message: "Email and password are required." },
        { status: 400 },
      );
    }

    const result = await signInWithEmail(body.email, body.password);

    if (!result.ok) {
      return NextResponse.json(result, { status: 401 });
    }

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to sign in." },
      { status: 500 },
    );
  }
}
