"use client";

import { FormEvent, useState } from "react";

export default function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const payload = {
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      fullName: String(form.get("fullName") ?? ""),
      businessName: String(form.get("businessName") ?? ""),
    };

    const endpoint =
      mode === "signin" ? "/api/auth/sign-in" : "/api/auth/sign-up";
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    setMessage(
      result.message ?? (result.ok ? "Success" : "Something went wrong"),
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-slate-50">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-8 shadow-2xl shadow-emerald-500/10">
        <div className="mb-6 flex gap-2 rounded-full border border-white/10 bg-slate-950 p-1">
          <button
            type="button"
            onClick={() => setMode("signin")}
            className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition ${
              mode === "signin"
                ? "bg-emerald-500 text-slate-950"
                : "text-slate-300"
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition ${
              mode === "signup"
                ? "bg-emerald-500 text-slate-950"
                : "text-slate-300"
            }`}
          >
            Sign up
          </button>
        </div>

        <h1 className="mb-6 text-3xl font-bold">Business login</h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {mode === "signup" && (
            <>
              <div>
                <label className="mb-1 block text-sm text-slate-300">
                  Full name
                </label>
                <input
                  name="fullName"
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-slate-300">
                  Business name
                </label>
                <input
                  name="businessName"
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white"
                  required
                />
              </div>
            </>
          )}

          <div>
            <label className="mb-1 block text-sm text-slate-300">Email</label>
            <input
              type="email"
              name="email"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-300">
              Password
            </label>
            <input
              type="password"
              name="password"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-emerald-400"
          >
            {mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>

        {message && <p className="mt-4 text-sm text-slate-200">{message}</p>}
      </div>
    </main>
  );
}
