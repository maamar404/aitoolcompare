import type { Tool } from "@/types";
import { computeRating } from "@/lib/tools";

export const tools: Tool[] = [
  // ── Therapists ───────────────────────────────────────────────────────────

  {
    slug: "mentalyc",
    name: "Mentalyc",
    tagline: "AI progress notes for therapists — done in seconds.",
    description_short:
      "Mentalyc is an AI-powered clinical documentation tool that generates SOAP, DAP, BIRP, and other note formats from session audio, with HIPAA-compliant transcription and treatment planning.",
    description_long: `Mentalyc transcribes therapy sessions and turns them into structured clinical notes in formats like SOAP, DAP, BIRP, GIRP, PIRP, PIE, and custom templates. The platform handles individual, group, couples, family, child, and supervisee sessions across all major modalities including EMDR, ABA, trauma-focused therapy, play therapy, and psychiatry.

Beyond note generation, Mentalyc offers Alliance Genie™ — a therapeutic alliance score derived from session content rather than questionnaires — plus longitudinal goal tracking, CPT code computation, and cross-session pattern recognition. Treatment plans and supervision notes are linked to session data for continuous progress threads.

Mentalyc is HIPAA, PHIPA, and SOC 2 Type II certified. Session audio is processed and immediately deleted. It integrates with SimplePractice, TherapyNotes, and Jane App — or works alongside any EHR without requiring a switch.`,
    logo_url: "/images/tools/mentalyc/logo.svg",
    symbol_url: "/images/tools/mentalyc/symbol/symbol.png",
    website_url: "https://www.mentalyc.com",
    affiliate_slug: "mentalyc",
    category_ids: ["ai-scribe"],
    primary_profession_ids: ["therapists"],
    task_ids: ["progress-notes", "treatment-plans", "session-transcription"],
    is_hipaa_compliant: true,
    hipaa_baa_available: true,
    is_soc2_compliant: true,
    trains_on_user_data: false,
    has_free_tier: false,
    has_free_trial: true,
    trial_days: 14,
    starting_price_usd: 19.99,
    pricing_model: "tiered",
    pricing_tiers: [
      {
        name: "Mini",
        monthly_usd: 19.99,
        annual_usd: 14.99,
        per_unit_label: "per month",
        features: [
          "40 notes/transcripts per month",
          "SOAP, DAP, and core note formats",
          "Session analytics",
        ],
      },
      {
        name: "Basic",
        monthly_usd: 39.99,
        annual_usd: 29.99,
        per_unit_label: "per month",
        features: [
          "100 notes/transcripts per month",
          "Alliance Genie™ (limited)",
          "AI Treatment Planner",
        ],
      },
      {
        name: "Pro",
        monthly_usd: 69.99,
        annual_usd: 59.99,
        per_unit_label: "per month",
        features: [
          "160 notes/transcripts per month",
          "Full Alliance Genie™",
          "Progress Tracker",
          "Supervision notes",
          "Multiple client types",
          "Custom templates",
        ],
        is_recommended: true,
      },
      {
        name: "Super",
        monthly_usd: 119.99,
        annual_usd: 99.99,
        per_unit_label: "per month",
        features: [
          "330 notes/transcripts per month",
          "Group therapy notes",
          "Priority support",
        ],
      },
      {
        name: "Team",
        monthly_usd: 59.99,
        annual_usd: 49.99,
        per_unit_label: "per seat/month",
        features: [
          "Unlimited notes",
          "Team management dashboard",
          "Full feature access",
        ],
      },
    ],
    key_features: [
      "AI note generation from session audio in SOAP, DAP, BIRP, GIRP, and 10+ formats",
      "Alliance Genie™ — therapeutic alliance scoring derived from session content",
      "Longitudinal goal and progress tracking across sessions",
      "CPT code auto-computation",
      "Group, couples, family, and child therapy support",
      "Treatment planning linked to session data",
      "SimplePractice, TherapyNotes, and Jane App integration",
    ],
    integrations: [
      { name: "SimplePractice", type: "native" },
      { name: "TherapyNotes", type: "native" },
      { name: "Jane App", type: "native" },
    ],
    launched_year: 2021,
    hq_location: "New York, USA",
    user_count: "30,000+",
    platforms: ["web", "ios", "android"],
    languages: ["English", "Spanish", "French", "Portuguese", "German"],
    ratings: {
      ease_of_use: 4.2,
      feature_depth: 4.8,
      value_for_money: 4.0,
      compliance_security: 5.0,
      support_reliability: 4.2,
    },
    rating: computeRating({ ease_of_use: 4.2, feature_depth: 4.8, value_for_money: 4.0, compliance_security: 5.0, support_reliability: 4.2 }),
    pros: [
      "Supports more note formats and therapy modalities than most competitors",
      "Alliance Genie™ provides session-level therapeutic alliance data without questionnaires",
      "14-day free trial with full Pro access — no credit card required",
      "SOC 2 Type II certified with audio deleted immediately after processing",
    ],
    cons: [
      "Monthly note caps on solo plans mean high-volume practices hit limits quickly",
      "No built-in telehealth or scheduling — documentation-only tool",
      "EHR integrations are read/write for notes but stop short of full workflow automation",
    ],
    best_for: [
      "Solo therapists needing fast, format-flexible progress notes",
      "Practices that want alliance and outcome data without extra questionnaires",
      "Clinicians who already have an EHR and want AI documentation on top",
    ],
    not_for: [
      "Practices wanting an all-in-one EHR replacement",
      "Very high-volume clinicians on solo plans who exceed monthly note caps",
    ],
    verdict_short:
      "The most format-flexible AI scribe for therapists, with standout Alliance Genie™ insights — but caps out solo plans quickly.",
    last_reviewed_at: "2026-05-13",
    last_data_updated_at: "2026-05-13",
    is_published: true,
    affiliate_program_status: "pending",
  },

  {
    slug: "upheal",
    name: "Upheal",
    tagline: "AI notes, telehealth, and practice tools — all in one.",
    description_short:
      "Upheal is a usage-based AI platform for therapists that combines HIPAA-compliant telehealth, automatic session notes, treatment planning, scheduling, and billing in a single tool.",
    description_long: `Upheal takes a practice-management-first approach: it combines HIPAA-compliant video calling, AI-generated session notes, scheduling, client intake forms, and payment processing into one platform. Notes are generated from session audio in under 60 seconds and are available in SOAP, DAP, BIRP, GIRP, PIRP, and 30+ other templates, with 170 clinically approved sections to draw from.

The pricing model is usage-based at $1 per session, capped at $69/month per provider — so low-volume practitioners pay proportionally less. A permanent free tier includes unlimited notes and HIPAA-compliant telehealth with no time limit. Enterprise plans add open API access, custom note development, dedicated success managers, and volume discounts.

Upheal is HIPAA, SOC 2, GDPR, and PHIPA certified. It supports migration from SimplePractice, TherapyNotes, Carepatron, Sessions Health, JaneApp, and Owl Practice.`,
    logo_url: "/images/tools/upheal/logo.svg",
    symbol_url: "/images/tools/upheal/symbol/symbol.png",
    website_url: "https://www.upheal.io",
    affiliate_slug: "upheal",
    category_ids: ["ai-scribe", "practice-management"],
    primary_profession_ids: ["therapists"],
    task_ids: [
      "progress-notes",
      "treatment-plans",
      "session-transcription",
      "meeting-summaries",
    ],
    is_hipaa_compliant: true,
    hipaa_baa_available: true,
    is_soc2_compliant: true,
    trains_on_user_data: false,
    has_free_tier: true,
    has_free_trial: true,
    trial_days: 30,
    starting_price_usd: 1,
    pricing_model: "usage-based",
    pricing_tiers: [
      {
        name: "Free",
        monthly_usd: 0,
        features: [
          "Unlimited AI notes",
          "HIPAA-compliant telehealth",
          "Client portal",
          "Basic scheduling",
        ],
      },
      {
        name: "Individual",
        monthly_usd: 69,
        per_unit_label: "per month (capped; billed at $1/session)",
        features: [
          "All Free features",
          "30+ note templates",
          "Treatment plan generation",
          "Billing and invoice generation",
          "Payment processing",
          "Google Calendar sync",
          "30-day money-back guarantee",
        ],
        is_recommended: true,
      },
      {
        name: "Group",
        monthly_usd: 69,
        per_unit_label: "per provider/month (capped; $1/session per provider)",
        features: [
          "All Individual features",
          "Multi-provider management",
          "Shared scheduling",
        ],
      },
      {
        name: "Enterprise",
        monthly_usd: null,
        features: [
          "Open API access",
          "Custom note development",
          "Dedicated success manager",
          "SLA availability",
          "Volume discounts",
          "SSO",
        ],
      },
    ],
    key_features: [
      "AI session notes in under 60 seconds — 30+ templates, 170 clinically approved sections",
      "HIPAA-compliant built-in telehealth video calling",
      "Usage-based pricing capped at $69/month — pay only for sessions",
      "Treatment plan generation with Golden Thread progress tracking",
      "Compliance checker for audit-proof documentation",
      "Client scheduling portal with Google Calendar sync",
      "Integrated payment processing and superbill generation",
    ],
    integrations: [
      { name: "Google Calendar", type: "native", notes: "Two-way sync" },
      { name: "Zoom", type: "native", notes: "Session capture via Chrome extension" },
      { name: "Stripe", type: "native", notes: "Payment processing" },
    ],
    launched_year: 2021,
    hq_location: "Prague, Czech Republic",
    user_count: "10,000+",
    platforms: ["web", "ios", "android"],
    languages: ["English", "Spanish", "French", "German", "Portuguese"],
    ratings: {
      ease_of_use: 4.5,
      feature_depth: 4.2,
      value_for_money: 4.8,
      compliance_security: 4.8,
      support_reliability: 4.0,
    },
    rating: computeRating({ ease_of_use: 4.5, feature_depth: 4.2, value_for_money: 4.8, compliance_security: 4.8, support_reliability: 4.0 }),
    pros: [
      "Permanent free tier with unlimited notes and telehealth — no time limit",
      "Usage-based cap at $69/month means part-time practitioners pay far less",
      "All-in-one: telehealth, notes, scheduling, and billing without extra subscriptions",
      "30-day free trial and money-back guarantee on paid plan",
    ],
    cons: [
      "Less note-format variety than Mentalyc — fewer specialty modality templates",
      "Payment processing fee (2.9% + $0.30) adds cost at higher billing volumes",
      "Enterprise features like open API require a sales call with no published pricing",
    ],
    best_for: [
      "Part-time or early-career therapists who want a low-risk entry point",
      "Solo practitioners wanting telehealth, notes, and billing in one tool",
      "Practices migrating from SimplePractice or TherapyNotes seeking a lower cost",
    ],
    not_for: [
      "Therapists needing highly specialized modality templates (EMDR, play therapy) — limited vs. Mentalyc",
      "Large group practices that need robust team management and reporting",
    ],
    verdict_short:
      "The best value AI scribe for therapists who also need telehealth — usage-based pricing and a permanent free tier make it uniquely accessible.",
    last_reviewed_at: "2026-05-13",
    last_data_updated_at: "2026-05-13",
    is_published: true,
    affiliate_program_status: "pending",
  },

  // ── Real Estate Agents ────────────────────────────────────────────────────

  {
    slug: "lofty",
    name: "Lofty",
    tagline: "The AI-powered CRM and lead platform built for real estate.",
    description_short:
      "Lofty is an AI-powered real estate platform combining CRM, IDX website, lead generation, marketing automation, and transaction management — with agentic AI that engages and qualifies leads autonomously.",
    description_long: `Lofty (formerly Chime) is a full-platform solution for real estate agents, teams, and brokers. At its core is an AI-powered CRM with dynamic lead scoring, automated SMS and email follow-up, and an agentic AI engine that can engage leads, book appointments, and prepare agents for calls — operating 24/7 without manual triggers.

The platform bundles an IDX website, Social Studio for automated social media marketing, a Power Dialer for outbound calls, transaction management tools, and market analysis. Lead generation programs deliver buyer and seller leads directly into the CRM pipeline.

Pricing is custom and quote-based across four tiers (Agent, Team, Broker, Enterprise) — specific prices require a demo request. Lofty serves 70,000+ real estate professionals and positions itself as a single platform replacing the fragmented stack of CRM, website, dialer, and marketing tools most agents maintain separately.`,
    logo_url: "/images/tools/lofty/logo.svg",
    symbol_url: "/images/tools/lofty/symbol/symbol.png",
    website_url: "https://lofty.com",
    affiliate_slug: "lofty",
    category_ids: ["productivity", "writing-assistant"],
    primary_profession_ids: ["real-estate-agents"],
    task_ids: ["client-emails", "market-analysis", "listing-copywriting", "meeting-summaries"],
    is_hipaa_compliant: false,
    hipaa_baa_available: false,
    trains_on_user_data: false,
    has_free_tier: false,
    has_free_trial: false,
    starting_price_usd: null,
    pricing_model: "custom",
    pricing_tiers: [
      {
        name: "Lofty Agent",
        monthly_usd: null,
        features: [
          "AI-powered CRM",
          "IDX website",
          "Marketing automation",
          "Mobile app",
          "Basic dialer",
          "Social Studio",
          "Reporting and listing tools",
        ],
      },
      {
        name: "Lofty Team",
        monthly_usd: null,
        features: [
          "All Agent features",
          "Team management",
          "Shared lead routing",
          "Team reporting",
        ],
      },
      {
        name: "Lofty Broker",
        monthly_usd: null,
        features: [
          "All Team features",
          "Broker-level reporting",
          "Multi-office support",
        ],
      },
      {
        name: "Lofty Enterprise",
        monthly_usd: null,
        features: [
          "All Broker features",
          "Custom integrations",
          "Dedicated support",
          "SLA guarantees",
        ],
      },
    ],
    key_features: [
      "Agentic AI that autonomously engages leads, books appointments, and prepares call briefs",
      "AI-powered CRM with dynamic lead scoring and automated follow-up sequences",
      "IDX website with SEO-optimized property listings and lead capture",
      "Social Studio for automated social media marketing",
      "Power Dialer for high-volume outbound calling",
      "Transaction management with paperless workflows",
      "Integrated lead generation programs (buyer and seller leads)",
    ],
    integrations: [
      { name: "MLS (320+ boards)", type: "native" },
      { name: "Integration Center", type: "api", notes: "70,000+ users; specific partners via Integration Center" },
    ],
    founded_year: 2018,
    launched_year: 2018,
    hq_location: "Atlanta, USA",
    user_count: "70,000+",
    platforms: ["web", "ios", "android"],
    languages: ["English"],
    ratings: {
      ease_of_use: 3.8,
      feature_depth: 4.8,
      value_for_money: 3.5,
      compliance_security: 4.0,
      support_reliability: 4.2,
    },
    rating: computeRating({ ease_of_use: 3.8, feature_depth: 4.8, value_for_money: 3.5, compliance_security: 4.0, support_reliability: 4.2 }),
    pros: [
      "Agentic AI engages and qualifies leads 24/7 without agent involvement",
      "All-in-one platform replaces separate CRM, website, dialer, and social tools",
      "MLS integration with 320+ boards keeps listing data current automatically",
      "Scales from solo agents to enterprise brokerages with the same platform",
    ],
    cons: [
      "No public pricing — every purchase requires a demo and quote request",
      "No free trial or free tier available",
      "Platform complexity can be overwhelming for solo agents who need only basic CRM",
    ],
    best_for: [
      "Teams and brokerages that want a single platform replacing multiple tools",
      "Agents running high-volume lead generation who need 24/7 automated follow-up",
      "Brokers needing MLS integration, transaction management, and team reporting together",
    ],
    not_for: [
      "Solo agents wanting a simple, low-cost CRM — the platform is built for scale",
      "Agents who need transparent pricing before booking a sales call",
    ],
    verdict_short:
      "The most capable all-in-one AI platform for real estate teams — but custom-only pricing and no trial make it a big commitment for solo agents.",
    last_reviewed_at: "2026-05-13",
    last_data_updated_at: "2026-05-13",
    is_published: true,
    affiliate_program_status: "pending",
  },

  {
    slug: "top-producer",
    name: "Top Producer",
    tagline: "Real estate CRM with MLS data, AI farming, and lead automation.",
    description_short:
      "Top Producer is a real estate CRM that combines MLS-integrated market reports, automated lead response, AI-powered geo-farming, and transaction management — with per-user pricing starting at $179/month.",
    description_long: `Top Producer is a veteran real estate CRM (originally launched in the 1980s) that has evolved into an AI-assisted platform. The core Pro plan ($179/user/month) includes Market Snapshot reports fed by live MLS data, automated SMS and email lead response, transaction management, and integration with 320+ MLS boards.

Add-on tiers layer in social media lead generation (Pro + Leads, from $479/month) and AI-powered geo-farming with predictive analytics to identify likely sellers in a target area (Pro + Farming, from $599/month). Team plans cover groups of 5, 10, or 25 users at flat rates ($399, $699, $1,199/month).

There is no free trial or free tier. Pricing is transparent and published, which sets Top Producer apart from competitors that require a demo call for quotes. The platform integrates with Google, Microsoft, and Apple calendars, and captures leads from hundreds of sources via MLS and social channels.`,
    logo_url: "/images/tools/top-producer/logo.png",
    symbol_url: "/images/tools/top-producer/symbol/symbol.png",
    website_url: "https://topproducer.com",
    affiliate_slug: "top-producer",
    category_ids: ["productivity", "research-analysis"],
    primary_profession_ids: ["real-estate-agents"],
    task_ids: ["client-emails", "market-analysis", "meeting-summaries"],
    is_hipaa_compliant: false,
    hipaa_baa_available: false,
    trains_on_user_data: false,
    has_free_tier: false,
    has_free_trial: false,
    starting_price_usd: 179,
    pricing_model: "per-user",
    pricing_tiers: [
      {
        name: "Pro",
        monthly_usd: 179,
        per_unit_label: "per user/month",
        features: [
          "MLS-integrated Market Snapshot reports",
          "Automated SMS and email lead response",
          "Transaction management",
          "MLS integration (320+ boards)",
          "Dynamic workflows",
          "Email/SMS templates and tracking",
        ],
      },
      {
        name: "Pro + Leads",
        monthly_usd: 479,
        per_unit_label: "per month (variable by lead volume)",
        features: [
          "Everything in Pro",
          "Social media lead generation",
          "Multi-touch automation",
          "Exclusive leads in target market",
        ],
        is_recommended: true,
      },
      {
        name: "Pro + Farming",
        monthly_usd: 599,
        per_unit_label: "per month (variable by farm size)",
        features: [
          "Everything in Pro",
          "AI-powered geo-farming",
          "Predictive analytics for likely sellers",
          "Multi-channel farming marketing",
          "Listing pipeline building",
        ],
      },
      {
        name: "Pro Teams 5",
        monthly_usd: 399,
        user_limit: 5,
        features: [
          "Team functionality",
          "Shared contact access",
          "Option to add farming or leads",
        ],
      },
      {
        name: "Pro Teams 10",
        monthly_usd: 699,
        user_limit: 10,
        features: ["All Teams 5 features", "Larger team management"],
      },
      {
        name: "Pro Teams 25",
        monthly_usd: 1199,
        user_limit: 25,
        features: ["All Teams 10 features", "Enterprise-scale team management"],
      },
    ],
    key_features: [
      "MLS-integrated Market Snapshot reports with live comparable sales data",
      "Automated lead response via SMS and email with dynamic workflows",
      "AI-powered geo-farming with predictive analytics to identify likely sellers",
      "Transaction management with MLS integration across 320+ boards",
      "Social media lead generation with multi-touch automation",
      "Google, Microsoft, and Apple calendar integration",
      "Lead capture from hundreds of MLS and social sources",
    ],
    integrations: [
      { name: "MLS (320+ boards)", type: "native" },
      { name: "Google Calendar", type: "native" },
      { name: "Microsoft Calendar", type: "native" },
      { name: "Apple Calendar", type: "native" },
      { name: "FiveStreet", type: "native", notes: "Lead response add-on at $25/user/month" },
    ],
    founded_year: 1990,
    launched_year: 1990,
    hq_location: "Austin, USA",
    user_count: "100,000+",
    platforms: ["web", "ios", "android"],
    languages: ["English"],
    ratings: {
      ease_of_use: 3.5,
      feature_depth: 4.5,
      value_for_money: 3.8,
      compliance_security: 3.8,
      support_reliability: 4.2,
    },
    rating: computeRating({ ease_of_use: 3.5, feature_depth: 4.5, value_for_money: 3.8, compliance_security: 3.8, support_reliability: 4.2 }),
    pros: [
      "Transparent published pricing — no sales call required to see costs",
      "Live MLS data in Market Snapshot reports keeps agent presentations current",
      "AI geo-farming with predictive analytics is rare at this price point",
      "Team plans offer flat-rate pricing that becomes cost-effective at 5+ users",
    ],
    cons: [
      "Starting price of $179/user/month is high for solo agents compared to general CRMs",
      "No free trial — significant financial commitment before evaluating fit",
      "Lead generation add-ons push monthly costs to $479–$599+ quickly",
    ],
    best_for: [
      "Established agents wanting MLS-integrated market reports and automated follow-up",
      "Teams of 5–25 agents looking for flat-rate CRM with MLS and transaction management",
      "Agents running geo-farming campaigns who need predictive seller identification",
    ],
    not_for: [
      "New agents or part-timers — $179/month base cost is hard to justify at low volume",
      "Agents who want a free trial before committing",
    ],
    verdict_short:
      "A mature, MLS-first CRM with genuinely useful AI farming — strong for established agents, expensive for those just starting out.",
    last_reviewed_at: "2026-05-13",
    last_data_updated_at: "2026-05-13",
    is_published: true,
    affiliate_program_status: "pending",
  },

  // ── Teachers ──────────────────────────────────────────────────────────────

  {
    slug: "magicschool",
    name: "MagicSchool",
    tagline: "80+ AI tools built specifically for K-12 educators.",
    description_short:
      "MagicSchool is a FERPA-compliant AI platform giving K-12 teachers 80+ tools for lesson planning, differentiation, quiz generation, IEPs, and student feedback — with a free tier that never expires.",
    description_long: `MagicSchool positions itself as "The AI Operating System for Schools," offering 80+ educator-specific tools covering lesson planning, worksheet and quiz generation, IEP writing, presentation building, rubric creation, and personalised student feedback. The platform also includes 50+ student-facing tools including Raina, an AI tutor chatbot with built-in safety guardrails.

The free tier is permanently available with access to core tools — no time limit. The Plus tier ($8.33–$12.99/user/month) adds unlimited generations, Studio Mode for editing AI output, and early feature access via MagicSchool Labs. Enterprise pricing (custom, contact sales) unlocks SIS/LMS integrations with Clever, ClassLink, Canvas, and Schoology, SSO, curriculum alignment tools, custom data privacy agreements, and dedicated professional development.

MagicSchool is FERPA, COPPA, SOC 2, and GDPR compliant, and carries Common Sense Privacy certification. Built-in safeguards prevent PII leaks in student-facing tools. It exports directly to Google Docs, Slides, Google Classroom, and Microsoft Office.`,
    logo_url: "/images/tools/magicschool/logo.png",
    symbol_url: "/images/tools/magicschool/symbol/symbol.png",
    website_url: "https://www.magicschool.ai",
    affiliate_slug: "magicschool",
    category_ids: ["writing-assistant", "productivity"],
    primary_profession_ids: ["teachers"],
    task_ids: ["lesson-planning", "grading-feedback", "parent-communication"],
    is_hipaa_compliant: false,
    hipaa_baa_available: false,
    is_ferpa_compliant: true,
    trains_on_user_data: false,
    has_free_tier: true,
    has_free_trial: true,
    trial_days: 14,
    starting_price_usd: 8.33,
    pricing_model: "per-user",
    pricing_tiers: [
      {
        name: "Free",
        monthly_usd: 0,
        features: [
          "20+ AI tools",
          "Standard language models",
          "Chrome and Edge extension",
          "Basic feedback tools (Glow & Grow, Next Steps)",
          "Google and Microsoft exports",
          "Brisk Boost opt-in access",
        ],
      },
      {
        name: "Plus",
        monthly_usd: 12.99,
        annual_usd: 8.33,
        per_unit_label: "per user/month",
        features: [
          "80+ AI tools",
          "Unlimited generations and output history",
          "Studio Mode (unlimited AI-output editing)",
          "Unlimited quizzes and class writing feedback",
          "MagicSchool Labs (early feature access)",
          "Student learning insights",
          "Raina AI tutor chatbot",
        ],
        is_recommended: true,
      },
      {
        name: "Enterprise",
        monthly_usd: null,
        features: [
          "All Plus features",
          "Custom data privacy agreement",
          "SIS/LMS integrations (Clever, ClassLink, Canvas, Schoology)",
          "Single Sign-On (SSO)",
          "Curriculum alignment and custom tools",
          "Advanced data dashboards",
          "Dedicated customer success manager",
          "White-glove onboarding and professional development",
        ],
      },
    ],
    key_features: [
      "80+ K-12-specific educator tools — lesson plans, quizzes, IEPs, rubrics, presentations",
      "50+ student tools including Raina AI tutor with PII safeguards",
      "Permanent free tier — no expiry, no credit card required",
      "FERPA, COPPA, SOC 2, and GDPR compliant with Common Sense Privacy certification",
      "Studio Mode for editing and refining AI-generated content",
      "Direct export to Google Docs, Slides, Google Classroom, and Microsoft Office",
      "Enterprise SIS/LMS integrations with Clever, ClassLink, Canvas, and Schoology",
    ],
    integrations: [
      { name: "Google Classroom", type: "native" },
      { name: "Google Docs & Slides", type: "native" },
      { name: "Microsoft Office", type: "native" },
      { name: "Clever", type: "native", notes: "Enterprise only" },
      { name: "ClassLink", type: "native", notes: "Enterprise only" },
      { name: "Canvas", type: "native", notes: "Enterprise only" },
      { name: "Schoology", type: "native", notes: "Enterprise only" },
    ],
    founded_year: 2022,
    launched_year: 2023,
    hq_location: "New York, USA",
    user_count: "5,000,000+",
    platforms: ["web", "chrome-extension"],
    languages: ["English", "Spanish", "French", "German", "Portuguese", "Arabic", "Chinese", "Japanese"],
    ratings: {
      ease_of_use: 4.6,
      feature_depth: 4.8,
      value_for_money: 4.8,
      compliance_security: 4.8,
      support_reliability: 4.0,
    },
    rating: computeRating({ ease_of_use: 4.6, feature_depth: 4.8, value_for_money: 4.8, compliance_security: 4.8, support_reliability: 4.0 }),
    pros: [
      "The largest library of K-12-specific AI tools in the category — 80+ educator tools",
      "Permanent free tier with real utility — not a crippled trial",
      "FERPA, COPPA, and Common Sense Privacy certified for safe use in schools",
      "Student-facing tools with built-in PII safeguards and AI tutor (Raina)",
    ],
    cons: [
      "SIS/LMS integrations (Clever, Canvas, Schoology) only available on Enterprise — requires sales call",
      "Free tier limited to 20+ tools; the full 80+ library requires a paid plan",
      "No dedicated mobile app — browser and extension only",
    ],
    best_for: [
      "Individual teachers wanting a wide toolkit without upfront cost",
      "Districts wanting a single FERPA-compliant AI platform with SSO and LMS integration",
      "Teachers who export frequently to Google Classroom or Microsoft Teams",
    ],
    not_for: [
      "Schools that need LMS integration without an Enterprise contract",
      "Educators looking for deep grading workflow automation rather than content generation",
    ],
    verdict_short:
      "The widest K-12 AI toolkit with the most educator-specific tools — and a genuinely useful free tier that makes it easy to start without budget approval.",
    last_reviewed_at: "2026-05-13",
    last_data_updated_at: "2026-05-13",
    is_published: true,
    affiliate_program_status: "pending",
  },

  {
    slug: "brisk-teaching",
    name: "Brisk Teaching",
    tagline: "AI feedback and content creation, right inside Google and Microsoft.",
    description_short:
      "Brisk Teaching is a FERPA-compliant AI extension for K-12 teachers that generates feedback, lesson plans, quizzes, and presentations directly inside Google Docs, Slides, Forms, Classroom, and Microsoft Office.",
    description_long: `Brisk Teaching works as a browser extension rather than a standalone app — it surfaces AI tools directly inside the documents teachers are already working in: Google Docs, Google Slides, Google Forms, Google Classroom, Microsoft Word, Microsoft PowerPoint, YouTube, Canvas, and online textbooks. The core workflow is to open a document, activate Brisk, and generate or give feedback without switching context.

Key capabilities include AI-generated presentations, quiz creation with answer keys, lesson plan generation, personalised student feedback (Glow & Grow, Next Steps), batch feedback across multiple assignments, reading level conversion, and the Inspect Writing tool which analyses student writing process via video. Brisk Next surfaces instructional material recommendations aligned to what teachers are working on.

The free tier (Educator Free) provides unlimited access to 20+ AI tools with no time limit. Paid tiers (Premium and Intelligence) target schools and districts with custom pricing, adding 35+ tools, turbo language models, admin dashboards, custom data privacy agreements, curriculum intelligence, and pacing/scope alignment. Brisk is FERPA, COPPA, SOC 2, ESSA, and GDPR compliant.`,
    logo_url: "/images/tools/brisk-teaching/logo.webp",
    symbol_url: "/images/tools/brisk-teaching/symbol/symbol.png",
    website_url: "https://www.briskteaching.com",
    affiliate_slug: "brisk-teaching",
    category_ids: ["writing-assistant", "productivity"],
    primary_profession_ids: ["teachers"],
    task_ids: ["lesson-planning", "grading-feedback", "parent-communication"],
    is_hipaa_compliant: false,
    hipaa_baa_available: false,
    is_ferpa_compliant: true,
    trains_on_user_data: false,
    has_free_tier: true,
    has_free_trial: false,
    starting_price_usd: null,
    pricing_model: "custom",
    pricing_tiers: [
      {
        name: "Educator Free",
        monthly_usd: 0,
        features: [
          "20+ AI tools",
          "Unlimited usage",
          "Standard language models",
          "Chrome and Edge extension",
          "Glow & Grow feedback",
          "Next Steps feedback",
          "Brisk Boost opt-in access",
          "50+ language support",
        ],
      },
      {
        name: "Premium",
        monthly_usd: null,
        per_unit_label: "custom pricing — contact sales",
        features: [
          "35+ AI tools",
          "Turbo language models",
          "District admin dashboard",
          "Custom data privacy agreements",
          "Rostering and SSO",
          "Dedicated customer success team",
          "Personalized professional development",
          "Standards and rubrics integration",
          "Unlimited usage",
        ],
      },
      {
        name: "Intelligence",
        monthly_usd: null,
        per_unit_label: "custom pricing — contact sales",
        features: [
          "All Premium features",
          "Curriculum Intelligence",
          "Pacing and scope & sequence integration",
          "District guidelines customization",
          "White glove curriculum onboarding",
          "Curriculum-informed gap analysis",
        ],
      },
    ],
    key_features: [
      "Browser extension — AI tools live inside Google Docs, Slides, Forms, and Microsoft Office",
      "Batch feedback across multiple student assignments simultaneously",
      "Inspect Writing — video analysis of student writing process",
      "Reading level conversion for differentiated instruction",
      "Quiz generation in Google Forms with auto-generated answer keys",
      "Presentation generator for Google Slides and PowerPoint",
      "FERPA, COPPA, SOC 2, ESSA, and GDPR compliant",
    ],
    integrations: [
      { name: "Google Docs", type: "native" },
      { name: "Google Slides", type: "native" },
      { name: "Google Forms", type: "native" },
      { name: "Google Classroom", type: "native" },
      { name: "Microsoft Word", type: "native" },
      { name: "Microsoft PowerPoint", type: "native" },
      { name: "Canvas", type: "native" },
      { name: "YouTube", type: "native" },
    ],
    founded_year: 2022,
    launched_year: 2022,
    hq_location: "San Francisco, USA",
    user_count: "2,000,000+",
    platforms: ["web", "chrome-extension"],
    languages: ["English", "Spanish", "French", "German", "Portuguese", "Italian", "Arabic", "Chinese", "Japanese", "Korean"],
    ratings: {
      ease_of_use: 4.7,
      feature_depth: 4.3,
      value_for_money: 4.8,
      compliance_security: 4.8,
      support_reliability: 3.8,
    },
    rating: computeRating({ ease_of_use: 4.7, feature_depth: 4.3, value_for_money: 4.8, compliance_security: 4.8, support_reliability: 3.8 }),
    pros: [
      "Works inside Google and Microsoft tools teachers already use — no context switching",
      "Batch feedback processes multiple student assignments in one action",
      "Free tier is genuinely unlimited — no note or generation caps",
      "Inspect Writing gives insight into student process, not just the final product",
    ],
    cons: [
      "Paid tiers (Premium, Intelligence) require a sales call — no published pricing for individuals",
      "No standalone app — requires Chrome, Edge, or a supported platform",
      "Smaller tool library than MagicSchool on the free tier (20+ vs. 80+)",
    ],
    best_for: [
      "Teachers who live in Google Workspace and want AI without leaving their documents",
      "Educators focused on writing feedback who need batch processing at class scale",
      "Districts wanting curriculum-aligned AI with pacing and scope integration",
    ],
    not_for: [
      "Teachers outside the Google/Microsoft ecosystem who need a standalone app",
      "Individuals who need premium features and want transparent per-seat pricing",
    ],
    verdict_short:
      "The best AI tool for teachers who work primarily in Google or Microsoft — the in-document experience is uniquely frictionless, and the free tier has no limits.",
    last_reviewed_at: "2026-05-13",
    last_data_updated_at: "2026-05-13",
    is_published: true,
    affiliate_program_status: "pending",
  },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getPublishedTools(): Tool[] {
  return tools.filter((t) => t.is_published);
}

export function getToolsByProfession(professionSlug: string): Tool[] {
  return tools.filter(
    (t) => t.is_published && t.primary_profession_ids.includes(professionSlug),
  );
}

export function getToolsByCategory(categorySlug: string): Tool[] {
  return tools.filter(
    (t) => t.is_published && t.category_ids.includes(categorySlug),
  );
}

export function getToolsByTask(taskSlug: string): Tool[] {
  return tools.filter(
    (t) => t.is_published && t.task_ids.includes(taskSlug),
  );
}
