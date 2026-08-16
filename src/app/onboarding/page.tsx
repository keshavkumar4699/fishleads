"use client";

import { FormEvent, useState } from "react";

const serviceOptions = [
  "Clinic",
  "Gym",
  "Salon",
  "Spa",
  "Dental Clinic",
  "Fitness Studio",
  "Other",
];

const timezones = [
  "UTC",
  "Asia/Kolkata",
  "Asia/Dubai",
  "America/New_York",
  "Europe/London",
];

export default function OnboardingPage() {
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const payload = {
      businessName: String(form.get("businessName") ?? ""),
      ownerName: String(form.get("ownerName") ?? ""),
      email: String(form.get("email") ?? ""),
      phoneNumber: String(form.get("phoneNumber") ?? ""),
      serviceType: String(form.get("serviceType") ?? ""),
      website: String(form.get("website") ?? ""),
      timezone: String(form.get("timezone") ?? "UTC"),
      whatsappNumber: String(form.get("whatsappNumber") ?? ""),
    };

    const response = await fetch("/api/business/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    setStatus(result.message ?? "Business profile saved.");
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-slate-50">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-slate-900 p-8 shadow-2xl shadow-emerald-500/10">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">
            Business setup
          </p>
          <h1 className="mt-3 text-4xl font-bold">
            Create your fishleads profile
          </h1>
        </div>

        <form className="grid gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm text-slate-300">
              Business name
            </label>
            <input
              name="businessName"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-300">
              Owner name
            </label>
            <input
              name="ownerName"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-300">
              Business email
            </label>
            <input
              type="email"
              name="email"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-300">
              Phone number
            </label>
            <input
              name="phoneNumber"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-300">
              WhatsApp number
            </label>
            <input
              name="whatsappNumber"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-300">
              Business type
            </label>
            <select
              name="serviceType"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white"
              defaultValue="Clinic"
              required
            >
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-300">
              Timezone
            </label>
            <select
              name="timezone"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white"
              defaultValue="Asia/Kolkata"
              required
            >
              {timezones.map((zone) => (
                <option key={zone} value={zone}>
                  {zone}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-sm text-slate-300">Website</label>
            <input
              type="url"
              name="website"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white"
              placeholder="https://yourbusiness.com"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-emerald-400"
            >
              Save business profile
            </button>
          </div>
        </form>

        {status && (
          <p className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            {status}
          </p>
        )}
      </div>
    </main>
  );
}
