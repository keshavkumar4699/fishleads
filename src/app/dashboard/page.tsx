const leads = [
  { name: "Priya S.", service: "Facial", status: "Booked", value: "$120" },
  {
    name: "Karan M.",
    service: "Personal training",
    status: "Follow-up",
    value: "$80",
  },
  { name: "Nisha R.", service: "Hair spa", status: "New", value: "$95" },
];

const stats = [
  { label: "New leads", value: "24" },
  { label: "Booked today", value: "9" },
  { label: "Revenue", value: "$1,420" },
  { label: "Response time", value: "< 30s" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-8 text-slate-50">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">
              Business dashboard
            </p>
            <h1 className="mt-2 text-3xl font-bold">fishleads overview</h1>
          </div>
          <button className="rounded-full bg-emerald-500 px-4 py-2 font-medium text-slate-950">
            Add new business
          </button>
        </header>

        <section className="grid gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-slate-900 p-5"
            >
              <p className="text-sm text-slate-400">{stat.label}</p>
              <p className="mt-3 text-3xl font-bold text-white">{stat.value}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 rounded-3xl border border-white/10 bg-slate-900 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Recent leads</h2>
            <span className="text-sm text-slate-400">Last 7 days</span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="text-sm uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="pb-4 pr-4">Customer</th>
                  <th className="pb-4 pr-4">Service</th>
                  <th className="pb-4 pr-4">Status</th>
                  <th className="pb-4 pr-4">Value</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr
                    key={lead.name}
                    className="border-t border-white/10 text-slate-200"
                  >
                    <td className="py-4 pr-4">{lead.name}</td>
                    <td className="py-4 pr-4">{lead.service}</td>
                    <td className="py-4 pr-4">
                      <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-xs text-emerald-300">
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-4 pr-4">{lead.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
