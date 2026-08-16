import { NextResponse } from "next/server";
import { signUpWithEmail } from "@/lib/auth";
import type { SignUpPayload } from "@/types/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<SignUpPayload>;

    if (!body.email || !body.password || !body.fullName || !body.businessName) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Full name, business name, email, and password are required.",
        },
        { status: 400 },
      );
    }

    const result = await signUpWithEmail(
      body.email,
      body.password,
      body.fullName,
      body.businessName,
    );

    if (!result.ok) {
      return NextResponse.json(result, { status: 400 });
    }

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to create account." },
      { status: 500 },
    );
  }
}
