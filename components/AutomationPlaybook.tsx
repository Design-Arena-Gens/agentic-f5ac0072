const playbooks = [
  {
    title: "Scrim Control Stack",
    trigger: "Calendar event + roster availability sync",
    flow: [
      "Send scrim briefing template 60 minutes prior.",
      "Auto-check confirmations; escalate unready players to staff DM.",
      "Drop lobby code + strat adjustments 15 minutes prior.",
      "Post scrim, auto-capture MVP poll + VOD review reminders."
    ],
    outcome:
      "Keeps lobby fills smooth and players aligned with zero manual follow-up."
  },
  {
    title: "Tournament Crisis Shield",
    trigger: "Rule changes or schedule delays",
    flow: [
      "Push instant alert with bullet summary + action items.",
      "Tag leadership + relevant rosters; auto pin message in WhatsApp.",
      "Spin up checklist for transport, nutrition, sleep resets.",
      "Generate sponsor-safe recap after crisis resolves."
    ],
    outcome: "Players stay calm, sponsors informed, staff instantly synced."
  },
  {
    title: "Hype Loop & Community Growth",
    trigger: "Major win, new signing, content milestone",
    flow: [
      "Queue celebratory script + creative assets for WhatsApp blast.",
      "Kick off story repost drive with copy/paste snippets.",
      "Auto-schedule midnight follow-up with stats + fan CTA.",
      "Update Notion/Discord with engagement metrics next morning."
    ],
    outcome: "Momentum captured while you sleep; fans stay engaged."
  }
];

const integrations = [
  {
    label: "Google Sheets",
    detail: "Sync roster load & scrim history."
  },
  {
    label: "Notion",
    detail: "Push highlights, track sponsor deliverables."
  },
  {
    label: "Discord Relay",
    detail: "Mirror key WhatsApp blasts to staff war-room."
  },
  {
    label: "Zapier / Make",
    detail: "Trigger CRM and leaderboard automations."
  }
];

export function AutomationPlaybook() {
  return (
    <section className="glass relative overflow-hidden border border-white/10 p-8 shadow-glow">
      <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-neon-green/20 blur-3xl" />
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-heading text-xs uppercase tracking-[0.5em] text-neon-blue">
            Automation operating system
          </p>
          <h2 className="font-heading text-3xl text-white">
            End-to-end WhatsApp playbooks
          </h2>
        </div>
        <div className="rounded-full border border-neon-green/30 bg-neon-green/10 px-4 py-2 text-xs uppercase tracking-widest text-neon-green">
          Works with WhatsApp Business API + manual flows
        </div>
      </header>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          {playbooks.map((playbook) => (
            <article
              key={playbook.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-heading text-2xl text-white">
                  {playbook.title}
                </h3>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.4em] text-white/60">
                  Trigger
                </span>
              </div>
              <p className="mt-2 text-sm text-white/60">{playbook.trigger}</p>
              <ol className="mt-4 space-y-3 text-sm text-white/70">
                {playbook.flow.map((step, index) => (
                  <li
                    key={step}
                    className="flex gap-3 rounded-xl border border-white/5 bg-black/30 px-4 py-3"
                  >
                    <span className="font-heading text-sm text-neon-blue">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-xl border border-neon-blue/20 bg-neon-blue/10 px-4 py-3 text-sm text-neon-blue">
                {playbook.outcome}
              </p>
            </article>
          ))}
        </div>
        <aside className="space-y-5">
          <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
            <h4 className="font-heading text-lg text-white">
              Plug your stack
            </h4>
            <p className="mt-2 text-sm text-white/60">
              SquadCommand feeds any workflow. Use native WhatsApp quick replies
              or Business API webhooks.
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {integrations.map((integration) => (
                <li
                  key={integration.label}
                  className="rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3"
                >
                  <span className="font-semibold text-white">
                    {integration.label}
                  </span>
                  <span className="ml-2 text-white/60">
                    {integration.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-neon-pink/30 bg-neon-pink/10 p-6 text-sm text-neon-pink">
            Want deep automation? Connect Meta&apos;s WhatsApp Cloud API to your
            service of choice. Fire SquadCommand webhooks to auto-send these
            scripts without manual copy/paste.
          </div>
        </aside>
      </div>
    </section>
  );
}
