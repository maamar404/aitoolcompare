type Row = {
  range: string;
  recommendation: string;
  reason: string;
};

type Config = {
  heading: string;
  footer: string;
  rows: Row[];
};

const THERAPISTS: Config = {
  heading: "Pricing guide by session volume",
  footer: "EHR integration needs, note formats, and platform scope will shift the decision — use this as a starting framework only.",
  rows: [
    { range: "0–10 sessions/mo", recommendation: "Heidi Health free · Berries free (10/mo) · Scribeberry free (20/mo)", reason: "No cost at low volume" },
    { range: "11–30 sessions/mo", recommendation: "Blueprint ($0.99/session)", reason: "Pay-per-session beats any flat rate below ~30 sessions" },
    { range: "31–60 sessions/mo", recommendation: "AutoNotes Economy ($14/mo annually)", reason: "Flat rate cheaper than $0.99/session above ~30" },
    { range: "61–100 sessions/mo", recommendation: "AutoNotes First Class ($34/mo annually)", reason: "Unlimited notes with live recording" },
    { range: "100+ sessions/mo", recommendation: "AutoNotes or Mentalyc", reason: "Flat unlimited beats all per-session models" },
  ],
};

const REAL_ESTATE_AGENTS: Config = {
  heading: "Pricing guide by budget and commitment",
  footer: "Lead gen tools (Offrs, SmartZip, Ylopo) require 6–12 month minimums. CRM tools (Follow Up Boss, Real Geeks) and Catalyze AI offer month-to-month flexibility. Confirm contract terms before signing.",
  rows: [
    { range: "Under $200/mo", recommendation: "Catalyze AI ($180/mo, no contract)", reason: "Lowest-friction entry for predictive seller leads" },
    { range: "$200–$500/mo", recommendation: "Follow Up Boss Grow ($69/user/mo) · Real Geeks Establish", reason: "Month-to-month CRM and all-in-one options" },
    { range: "$500–$800/mo", recommendation: "Lofty Agent (quote) · Structurely ISA · Revaluate", reason: "AI-agentic CRM, ISA add-on, or database scoring" },
    { range: "$800–$1,200/mo", recommendation: "SmartZip · Offrs geo-farm · Ylopo + Raiya AI", reason: "Territory-exclusive predictive farming — 6–12 mo minimum" },
    { range: "$1,200+/mo", recommendation: "Lofty team plan · Ylopo with full ad management", reason: "Annual contracts — best value at 5+ agent teams" },
  ],
};

const TEACHERS: Config = {
  heading: "Pricing guide by use case and budget",
  footer: "Tools with student-facing features (SchoolAI, Curipod) may require district EdTech approval. Teacher-facing tools (Diffit, Eduaide.Ai, Twee) can be adopted individually without district review.",
  rows: [
    { range: "Free, no budget", recommendation: "Diffit (unlimited differentiation) · MagicSchool free (20+ tools) · SchoolAI free (5 Spaces)", reason: "All three free tiers are genuinely usable, not trial-only" },
    { range: "Under $10/mo", recommendation: "Eduaide.Ai Pro ($5.99/mo) · Twee Basic ($6.50/mo annually)", reason: "Most resource types per dollar in the category" },
    { range: "$10–$15/mo", recommendation: "SchoolAI Teacher Pro ($9.99/mo) · MagicSchool Plus ($8.33/mo annual)", reason: "Student-facing AI or full 80+ tool library" },
    { range: "$15/mo", recommendation: "Diffit Individual ($14.99/mo) if you need Google Docs/Slides export", reason: "Only upgrade Diffit if PDF export isn't enough" },
    { range: "School/District budget", recommendation: "SchoolAI · Curipod · Brisk Teaching enterprise", reason: "Full LMS integration, SSO, and admin dashboards require institutional plans" },
  ],
};

const DEVELOPERS: Config = {
  heading: "Pricing guide by budget and use case",
  footer: "CLI agents like Claude Code bill by subscription or API tokens, so heavy use can shift the math — pair frontier models with prompt caching to control cost. Team and enterprise tiers add SSO and admin controls.",
  rows: [
    { range: "Free / open source", recommendation: "Aider (free, pay only for tokens) · GitHub Copilot free tier · Windsurf free tier", reason: "Genuinely usable free options — Aider is free forever, or free locally via Ollama" },
    { range: "Under $20/mo", recommendation: "GitHub Copilot Pro ($10) · Windsurf Pro ($15)", reason: "Best entry points for completion and agentic AI IDEs" },
    { range: "$20/mo", recommendation: "Cursor Pro ($20) · Claude Code Pro ($20) · Warp Build ($20)", reason: "The most capable AI IDE, terminal agent, or AI terminal at the standard tier" },
    { range: "Code review (per seat)", recommendation: "Sourcery Pro ($10/user) · CodeRabbit Pro ($24/user) · Qodo Teams ($30/user)", reason: "Sourcery for Python quality, CodeRabbit for depth, Qodo for review + tests" },
    { range: "Heavy / team use", recommendation: "Claude Code Max ($100) · Cursor Business ($40/user) · Warp Teams ($18/user)", reason: "Higher limits, admin controls, and no-training data posture for proprietary code" },
  ],
};

const CONFIGS: Record<string, Config> = {
  therapists: THERAPISTS,
  "real-estate-agents": REAL_ESTATE_AGENTS,
  teachers: TEACHERS,
  developers: DEVELOPERS,
};

type Props = {
  profession?: string;
};

export function PricingGuideTable({ profession = "therapists" }: Props) {
  const config: Config = CONFIGS[profession] ?? THERAPISTS;
  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-border">
      <div className="bg-accent-bg px-4 py-3 border-b border-border">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">{config.heading}</p>
      </div>
      <div className="divide-y divide-border">
        {config.rows.map((row) => (
          <div key={row.range} className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[160px_1fr_auto] sm:gap-4 sm:items-center hover:bg-bg-subtle transition-colors duration-150">
            <span className="text-xs font-semibold text-text">{row.range}</span>
            <span className="text-sm text-text-muted">{row.recommendation}</span>
            <span className="text-xs text-text-subtle italic">{row.reason}</span>
          </div>
        ))}
      </div>
      <div className="bg-bg-subtle px-4 py-3 border-t border-border">
        <p className="text-xs text-text-subtle">{config.footer}</p>
      </div>
    </div>
  );
}
