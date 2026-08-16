const stats = [
  { label: "Missed calls recovered", value: "93%" },
  { label: "Avg. reply time", value: "< 30s" },
  { label: "Bookings created", value: "3.4x" },
  { label: "Revenue captured", value: "+42%" },
];

const features = [
  {
    title: "AI WhatsApp responses",
    description:
      "Answer missed calls and WhatsApp enquiries instantly with natural AI conversations for clinics, gyms, salons, and more.",
  },
  {
    title: "Calendar booking flow",
    description:
      "Check real-time availability through Google Calendar, confirm slots, and reduce manual scheduling admin work.",
  },
  {
    title: "Payments and reminders",
    description:
      "Collect deposits, send reminders, and follow up automatically for no-shows and repeat bookings.",
  },
];

const integrations = [
  "Groq / Llama 3",
  "Meta WhatsApp Cloud API",
  "Supabase PostgreSQL",
  "Google Calendar",
  "Twilio Voice",
  "PhonePe",
];

const workflow = [
  "A customer calls or messages after hours.",
  "fishleads triages the lead with AI and asks the right questions.",
  "Availability is checked, the appointment is booked, and payment is collected.",
  "The customer gets reminders and post-visit follow-ups automatically.",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.25),transparent_40%),radial-gradient(circle_at_right,_rgba(56,189,248,0.16),transparent_30%)]" />
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-10 lg:px-8">
          <nav className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-slate-950">
                F
              </div>
              <span className="text-lg font-semibold">fishleads</span>
            </div>
            <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
              <a href="#features" className="hover:text-white">
                Features
              </a>
              <a href="#workflow" className="hover:text-white">
                Workflow
              </a>
              <a href="#integrations" className="hover:text-white">
                Integrations
              </a>
            </div>
            <button className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-emerald-400">
              Book a demo
            </button>
          </nav>

          <div className="grid items-center gap-14 pb-10 pt-16 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-6 inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-200">
                AI WhatsApp receptionist for local businesses
              </div>
              <h1 className="max-w-xl text-5xl font-black tracking-tight text-white sm:text-6xl">
                Turn missed calls into booked appointments.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-slate-300">
                fishleads answers every enquiry, qualifies the lead, checks
                real-time availability, books the appointment, handles payment,
                and follows up automatically through WhatsApp.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="rounded-full bg-emerald-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-emerald-400">
                  Start free trial
                </button>
                <button className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10">
                  View demo
                </button>
              </div>
              <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <p className="text-2xl font-bold text-white">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-emerald-400/20 bg-slate-900/80 p-6 shadow-2xl shadow-emerald-500/10">
              <div className="rounded-2xl border border-white/10 bg-slate-950 p-4">
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl bg-emerald-500/10 p-3 text-sm text-emerald-100">
                    <p className="font-medium">Customer</p>
                    <p className="mt-1">
                      Hi, I need a facial appointment this week.
                    </p>
                  </div>
                  <div className="ml-auto max-w-[85%] rounded-2xl bg-sky-500/10 p-3 text-sm text-sky-100">
                    <p className="font-medium">fishleads</p>
                    <p className="mt-1">
                      Absolutely — I can check the next open slots for Tuesday
                      or Thursday.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-emerald-500/10 p-3 text-sm text-emerald-100">
                    <p className="font-medium">Customer</p>
                    <p className="mt-1">Tuesday at 4 PM works for me.</p>
                  </div>
                  <div className="ml-auto max-w-[85%] rounded-2xl bg-sky-500/10 p-3 text-sm text-sky-100">
                    <p className="font-medium">fishleads</p>
                    <p className="mt-1">
                      Perfect — I’ve reserved your session and sent the payment
                      link.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Why businesses switch
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Built for local service businesses that rely on daily bookings.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-xl text-emerald-300">
                ✓
              </div>
              <h3 className="text-xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-3 text-slate-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="workflow"
        className="border-y border-white/10 bg-slate-900/60"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
              Simple workflow
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              From first enquiry to confirmed booking in minutes.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {workflow.map((step, index) => (
              <div
                key={step}
                className="rounded-3xl border border-white/10 bg-slate-950 p-5"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/15 text-sm font-bold text-sky-300">
                  {index + 1}
                </div>
                <p className="text-slate-200">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="integrations"
        className="mx-auto max-w-7xl px-6 py-20 lg:px-8"
      >
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Integrated stack
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Ready for modern service businesses.
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {integrations.map((integration) => (
            <span
              key={integration}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
            >
              {integration}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
