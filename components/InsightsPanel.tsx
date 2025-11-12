const insights = [
  {
    label: "Response speed",
    value: "11m avg",
    detail: "Players react to scrim pings within 11 minutes."
  },
  {
    label: "Engagement",
    value: "87%",
    detail: "Roster reacted to last 5 hype drops."
  },
  {
    label: "Sponsor compliance",
    value: "100%",
    detail: "All deliverables shipped this week."
  }
];

const experiments = [
  {
    name: "Nightly win recap bot",
    result: "Saved 2 hours manual coordination, 96% read rate."
  },
  {
    name: "Scrim readiness emoji poll",
    result: "Instantly surfaced fatigue, allowed roster swap."
  },
  {
    name: "Auto VOD review reminder",
    result: "Doubled analyst turnaround for match breakdowns."
  }
];

export function InsightsPanel() {
  return (
    <section className="glass relative overflow-hidden border border-white/10 p-8 shadow-glow">
      <div className="absolute -top-20 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-neon-blue/20 blur-3xl" />
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-heading text-xs uppercase tracking-[0.5em] text-neon-blue">
            Ops intel
          </p>
          <h2 className="font-heading text-3xl text-white">
            Live feedback on your WhatsApp engine
          </h2>
        </div>
      </header>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-950/70 p-6">
          <h3 className="font-heading text-lg text-white">Momentum metrics</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {insights.map((insight) => (
              <div
                key={insight.label}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-center"
              >
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/50">
                  {insight.label}
                </p>
                <p className="mt-2 font-heading text-2xl text-white">
                  {insight.value}
                </p>
                <p className="mt-2 text-xs text-white/60">{insight.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-heading text-lg text-white">Experiments to run</h3>
          <ul className="mt-4 space-y-4 text-sm text-white/70">
            {experiments.map((experiment) => (
              <li
                key={experiment.name}
                className="rounded-xl border border-white/5 bg-black/30 px-4 py-3"
              >
                <span className="font-semibold text-white">
                  {experiment.name}
                </span>
                <p className="text-white/60">{experiment.result}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
