import { AutomationPlaybook } from "@/components/AutomationPlaybook";
import { CommandCenter } from "@/components/CommandCenter";
import { InsightsPanel } from "@/components/InsightsPanel";
import { MessageBlueprints } from "@/components/MessageBlueprints";
import { TaskBoard } from "@/components/TaskBoard";

const heroHighlights = [
  {
    title: "Scrim autopilot",
    detail: "Prep, reminders, lobby codes, VOD reviews – fully systemised."
  },
  {
    title: "Sponsor safe",
    detail: "Deliverables scripted, compliance tracked, reports ready."
  },
  {
    title: "Roster energized",
    detail: "Pulse checks, hype loops, recovery alerts executed on schedule."
  }
];

export default function Home() {
  return (
    <main className="relative mx-auto max-w-6xl space-y-16 px-6 py-14">
      <div className="absolute inset-0 -z-10 h-full w-full bg-radial-grid opacity-70" />
      <section className="glass relative overflow-hidden border border-white/10 p-10 text-white shadow-glow">
        <div className="absolute -top-24 left-10 h-48 w-48 rounded-full bg-neon-blue/30 blur-3xl" />
        <div className="absolute -bottom-16 right-12 h-40 w-40 rounded-full bg-neon-green/30 blur-3xl" />
        <p className="font-heading text-xs uppercase tracking-[0.7em] text-neon-blue">
          SquadCommand · WhatsApp AI
        </p>
        <h1 className="mt-4 font-heading text-5xl font-semibold leading-tight text-white md:text-6xl">
          Run your eSports WhatsApp groups <span className="text-neon-green">like a pro control room</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/70">
          Queue scrims, hype drops, sponsor deliverables, and roster health
          pulses with one tap. SquadCommand keeps your squads synced,
          disciplined, and market-ready straight inside WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#mission-planner"
            className="rounded-full bg-gradient-to-r from-neon-green via-neon-blue to-neon-pink px-6 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-slate-950 shadow-glow transition hover:opacity-85"
          >
            Enter control center
          </a>
          <a
            href="#playbooks"
            className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-white/70 transition hover:border-neon-blue/40 hover:text-white"
          >
            Load playbooks
          </a>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {heroHighlights.map((highlight) => (
            <div
              key={highlight.title}
              className="rounded-2xl border border-white/10 bg-black/40 px-5 py-6"
            >
              <h3 className="font-heading text-lg text-white">
                {highlight.title}
              </h3>
              <p className="mt-2 text-sm text-white/60">{highlight.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div id="mission-planner" className="space-y-16">
        <CommandCenter />
        <TaskBoard />
        <MessageBlueprints />
        <InsightsPanel />
      </div>

      <div id="playbooks" className="space-y-16 pb-20">
        <AutomationPlaybook />
        <section className="glass border border-white/10 p-8 text-sm text-white/70">
          <h2 className="font-heading text-2xl text-white">
            Deploy it to your squad
          </h2>
          <ul className="mt-4 space-y-3">
            <li>
              Connect WhatsApp Business API or run manual copy/paste from the
              templates above.
            </li>
            <li>
              Pair with Google Sheets, Notion, or Airtable to maintain player
              data, map triggers, and log responses.
            </li>
            <li>
              Add automation glue using Zapier, Make, or in-house scripts to
              push updates into Discord, OBS overlays, CRM, or streaming bots.
            </li>
          </ul>
          <p className="mt-4 text-white/50">
            SquadCommand ships as a Vercel-ready Next.js app so you can iterate
            automations, embed analytics, or hardwire on-call staff workflows
            without leaving your browser.
          </p>
        </section>
      </div>
    </main>
  );
}
