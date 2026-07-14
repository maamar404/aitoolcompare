export type NavItem = {
  label: string;
  href: string;
};

export type NavDropdown = {
  label: string;
  items: NavItem[];
};

export type FooterNav = {
  professions: NavItem[];
  tools: NavItem[];
  legal: NavItem[];
};

export const professionDropdown: NavDropdown = {
  label: "By profession",
  items: [
    { label: "Developers", href: "/for/developers" },
    { label: "Real Estate Agents", href: "/for/real-estate-agents" },
    { label: "Teachers", href: "/for/teachers" },
    { label: "Therapists", href: "/for/therapists" },
  ],
};

export const taskDropdown: NavDropdown = {
  label: "By task",
  items: [
    { label: "CLI Coding Agent", href: "/tasks/cli-agent" },
    { label: "Client Emails", href: "/tasks/client-emails" },
    { label: "Code Completion", href: "/tasks/code-completion" },
    { label: "Code Documentation", href: "/tasks/code-documentation" },
    { label: "Code Review", href: "/tasks/code-review" },
    { label: "Grading & Feedback", href: "/tasks/grading-feedback" },
    { label: "Lesson Planning", href: "/tasks/lesson-planning" },
    { label: "Listing Copywriting", href: "/tasks/listing-copywriting" },
    { label: "Market Analysis", href: "/tasks/market-analysis" },
    { label: "Meeting Summaries", href: "/tasks/meeting-summaries" },
    { label: "Parent Communication", href: "/tasks/parent-communication" },
    { label: "Progress Notes", href: "/tasks/progress-notes" },
    { label: "Session Transcription", href: "/tasks/session-transcription" },
    { label: "Test Generation", href: "/tasks/test-generation" },
    { label: "Treatment Plans", href: "/tasks/treatment-plans" },
  ],
};

export const mainNavLinks: NavItem[] = [
  { label: "Compare Tools", href: "/compare" },
  { label: "All Tools", href: "/tools" },
  { label: "Blog", href: "/blog" },
];

// Legacy flat list — kept for MobileNav compatibility
export const mainNav: NavItem[] = [
  { label: "For Developers", href: "/for/developers" },
  { label: "For Therapists", href: "/for/therapists" },
  { label: "For Real Estate Agents", href: "/for/real-estate-agents" },
  { label: "For Teachers", href: "/for/teachers" },
  { label: "Compare Tools", href: "/compare" },
  { label: "All Tools", href: "/tools" },
  { label: "Blog", href: "/blog" },
];

export const footerNav: FooterNav = {
  professions: [
    { label: "AI Tools for Developers", href: "/for/developers" },
    { label: "AI Tools for Therapists", href: "/for/therapists" },
    { label: "AI Tools for Real Estate Agents", href: "/for/real-estate-agents" },
    { label: "AI Tools for Teachers", href: "/for/teachers" },
  ],
  tools: [
    { label: "Compare Tools", href: "/compare" },
    { label: "All Tools", href: "/tools" },
    { label: "Blog", href: "/blog" },
  ],
  legal: [
    { label: "About", href: "/about" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Contact", href: "/contact" },
  ],
};
