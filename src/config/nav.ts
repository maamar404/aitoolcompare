export type NavItem = {
  label: string;
  href: string;
};

export type FooterNav = {
  professions: NavItem[];
  tools: NavItem[];
  legal: NavItem[];
};

export const mainNav: NavItem[] = [
  { label: "For Therapists", href: "/for/therapists" },
  { label: "For Real Estate Agents", href: "/for/real-estate-agents" },
  { label: "For Teachers", href: "/for/teachers" },
  { label: "Compare Tools", href: "/compare" },
  { label: "Blog", href: "/blog" },
];

export const footerNav: FooterNav = {
  professions: [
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
    { label: "Disclosure", href: "/disclosure" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Contact", href: "/contact" },
  ],
};
