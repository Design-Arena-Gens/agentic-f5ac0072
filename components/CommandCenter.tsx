import { clsx } from "clsx";

const stats = [
  {
    label: "Scrims Locked",
    value: "5",
    change: "+2",
    accent: "from-neon-green to-neon-blue"
  },
  {
    label: "Announcements Ready",
    value: "11",
    change: "Auto-staged",
    accent: "from-neon-pink to-neon-blue"
  },
  {
    label: "Sponsor Tasks",
    value: "3",
    change: "All green",
    accent: "from-neon-yellow to-neon-green"
  },
  {
    label: "Player Pulse",
    value: "92%",
    change: "On fire",
    accent: "from-neon-blue to-neon-pink"
  }
];

const quickWins = [
  "Auto-schedule scrim reminders 90 minutes before start time.",
  "Tag team captains when new lobby codes drop.",
  "Queue sponsor shoutout templates for stream openers."
];

export function CommandCenter() {
  return (
    <section className="glass grid-overlay relative overflow-hidden p-8 shadow-glow">
      <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-neon-blue/20 blur-3xl" />
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-heading text-sm uppercase tracking-[0.45em] text-neon-blue">
            WhatsApp control room
          </p>
          <h2 className="font-heading text-4xl font-semibold text-white">
            Squad Status · Auto-Pilot <span className="text-neon-green">ON</span>
          </h2>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest text-white/80">
          Live sync · Last pulse 28s ago
        </div>
      </header>
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={clsx(
              "rounded-2xl border border-white/5 bg-gradient-to-br p-[1px]"
            )}
          >
            <div className="rounded-[1.03rem] bg-slate-950/80 p-4">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                {stat.label}
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-heading text-3xl font-semibold text-white">
                  {stat.value}
                </span>
                <span className="text-xs uppercase text-neon-green">
                  {stat.change}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
          <h3 className="font-heading text-lg text-white">
            High Impact Automations
          </h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            {quickWins.map((win) => (
              <div
                key={win}
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.04] px-4 py-3"
              >
                <span className="h-2 w-2 rounded-full bg-neon-green shadow-glow" />
                <span>{win}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-6">
          <h3 className="font-heading text-lg text-white">
            Priority Mission Stack
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="rounded-lg border border-white/5 bg-white/[0.05] px-4 py-3">
              Daily digest auto-post at 10:00 PM IST.
            </li>
            <li className="rounded-lg border border-white/5 bg-white/[0.05] px-4 py-3">
              Roster feels low? Trigger momentum hype script.
            </li>
            <li className="rounded-lg border border-white/5 bg-white/[0.05] px-4 py-3">
              Prep sponsor activation for tomorrow&apos;s scrim night.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
