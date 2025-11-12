'use client';

import { useMemo, useState } from "react";

type Scenario =
  | "Scrim Reminder"
  | "Tournament Alert"
  | "Roster Pulse"
  | "Sponsor Activation"
  | "Content Drop";

const scenarioData: Record<
  Scenario,
  {
    headline: string;
    objective: string;
    template: string;
    settings: string[];
  }
> = {
  "Scrim Reminder": {
    headline: "Scrim Night · Lobby drops 8:00 PM",
    objective:
      "Lock player readiness, share lobby details, and auto-assign VOD review.",
    template: `🚨 **SCRIM BRIEF** 🚨

Lobby: {{lobby_code}} · Drop @ 8:00 PM sharp
Roster: {{players}}
Coach POV: {{coach}}

Checklist:
• Warm-up done? reply 🔥 if locked
• Stream delay: {{delay}}
• VOD review assigned to: {{analyst}}

Let's farm W's. No delays. #STACKED`,
    settings: [
      "Send 75 mins before start",
      "Tag only active roster",
      "Auto-followup 15 mins before if <80% confirmations"
    ]
  },
  "Tournament Alert": {
    headline: "Day 2 · Points reset & new drop spots",
    objective: "Share new rule update, confirm travel, push hype CTA.",
    template: `🎯 **TOURNAMENT OPERATIONS** 🎯

Event: {{event_name}} Day 2
Lobby check-in: {{check_in_time}}
Updates:
• Drop spots moved to {{drop_spots}}
• Points reset, aggressive needed early!

Travel pulse: react ✈️ when you leave hotel lobby.
Captains hop on voice at {{voice_time}}. Bring strats. Let's dominate.`,
    settings: [
      "Send immediately on update",
      "Tag team managers + leadership",
      "Schedule recap digest post-event"
    ]
  },
  "Roster Pulse": {
    headline: "Weekly roster pulse · mood check",
    objective:
      "Gauge player energy, collect blockers, escalate to staff if needed.",
    template: `💬 **WEEKLY PULSE** 💬

Drop a quick react:
😤 = Locked in
😴 = Need boost
🧠 = Want 1:1 review

Blockers? DM me or reply here. Need to know if scrim load is too heavy. Hydrate, stretch, stay lethal. ⚔️`,
    settings: [
      "Send every Monday 12:30 PM",
      "Auto-escalate ⚠️ responses to staff channel",
      "Tag IGLs if <60% responded"
    ]
  },
  "Sponsor Activation": {
    headline: "Sponsor deliverable drop · micro video",
    objective:
      "Remind roster of sponsor deliverables, attach short script, ensure compliance.",
    template: `📢 **SPONSOR PLAY** 📢

Brand: {{sponsor_name}}
Asset: 20s hype reel
Script hook: "{{hook_line}}"
Deadline: {{deadline}}

Steps:
1. Record vertical clip (no filters)
2. Mention CTA: {{call_to_action}}
3. Upload to drive: {{drive_link}}

Hit ✅ when uploaded. Need all clips synced before {{cutoff_time}}.`,
    settings: [
      "Tag only creators roster",
      "Auto-remind anyone not ✅ after 2 hours",
      "Send compiled report to sponsor channel"
    ]
  },
  "Content Drop": {
    headline: "Highlight reel ready · blast at 9 PM",
    objective:
      "Coordinate social push, assign caption templates, set reminder loops.",
    template: `⚡ **CONTENT DROP ALERT** ⚡

Piece: {{content_title}}
Caption preset: "{{caption_snippet}}"
Hashtags: {{hashtags}}

Schedule:
• YouTube premier: {{youtube_time}}
• Insta reel: {{instagram_time}}

Reply ✅ once queued. Need 2 story reposts each tagging {{brand_tags}}. Let's spike the algo. 🚀`,
    settings: [
      "Send 30 mins before drop",
      "Auto-schedule recap analytics tomorrow 11 AM",
      "Tag content lead + community manager"
    ]
  }
};

export function MessageBlueprints() {
  const [scenario, setScenario] = useState<Scenario>("Scrim Reminder");
  const [copied, setCopied] = useState(false);

  const active = useMemo(() => scenarioData[scenario], [scenario]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(active.template);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.warn("Clipboard copy failed", error);
    }
  }

  return (
    <section className="glass relative overflow-hidden border border-white/10 p-8 shadow-glow">
      <div className="absolute -left-20 top-[20%] h-56 w-56 rounded-full bg-neon-pink/20 blur-3xl" />
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-heading text-xs uppercase tracking-[0.5em] text-neon-blue">
            Message macros
          </p>
          <h2 className="font-heading text-3xl text-white">
            Auto-ready WhatsApp blueprints
          </h2>
        </div>
        <select
          value={scenario}
          onChange={(event) => setScenario(event.target.value as Scenario)}
          className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-widest text-white outline-none backdrop-blur transition hover:border-neon-blue/40"
        >
          {Object.keys(scenarioData).map((label) => (
            <option key={label} value={label}>
              {label}
            </option>
          ))}
        </select>
      </header>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
          <h3 className="font-heading text-xl text-white">{active.headline}</h3>
          <p className="mt-2 text-sm text-white/60">{active.objective}</p>
          <pre className="mt-6 whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/65 p-5 font-mono text-sm leading-relaxed text-neon-green/90 shadow-inner">
            {active.template}
          </pre>
          <button
            onClick={handleCopy}
            className="mt-4 w-full rounded-xl bg-gradient-to-r from-neon-green via-neon-blue to-neon-pink px-4 py-3 text-sm font-semibold uppercase tracking-widest text-slate-950 transition hover:opacity-90"
          >
            {copied ? "Copied to clipboard" : "Copy for WhatsApp drop"}
          </button>
        </article>
        <aside className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <h4 className="font-heading text-lg text-white">Automation knobs</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {active.settings.map((setting) => (
                <li
                  key={setting}
                  className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3"
                >
                  {setting}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-neon-blue/30 bg-neon-blue/10 p-6 text-sm text-neon-blue">
            Replace placeholders like <code>{`{{lobby_code}}`}</code> or{" "}
            <code>{`{{deadline}}`}</code> with live values. Paste directly in
            WhatsApp or schedule via Business API flow.
          </div>
        </aside>
      </div>
    </section>
  );
}
