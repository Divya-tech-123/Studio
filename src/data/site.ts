import type { NavItem } from "@/types";

/**
 * Company-level content. Everything marked TODO is a placeholder that must be
 * replaced with real Studio R details before launch.
 */
export const site = {
  name: "Studio R",
  tagline: "From Ground to Grandeur.",
  promise: "One Vision. One Team. Complete Execution.",
  description:
    "Studio R is an integrated design-build company bringing architecture, planning, civil construction, interiors, landscape, MEP engineering and specialist finishing together under one vision across India.",
  // TODO: replace with real contact details
  email: "hello@studio-r.example",
  phone: "+91 9553344833",
  whatsapp: "+91 95533 44833",
  address: ["Studio R", "Address to be confirmed", "India"],
  hours: "Mon – Sat, 10:00 – 19:00 IST",
  social: [
    { label: "Instagram", href: "#" }, // TODO
    { label: "LinkedIn", href: "#" }, // TODO
    { label: "Behance", href: "#" }, // TODO
  ],
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Sectors", href: "/sectors" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const secondaryNav: NavItem[] = [
  { label: "Process", href: "/process" },
  { label: "Careers", href: "/careers" },
  { label: "Start Your Project", href: "/start-your-project" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
];

export const whyStudioR = [
  {
    title: "Integrated design-build",
    text: "Design intent and buildability are resolved together, so drawings arrive on site already tested against cost, sequence and method.",
  },
  {
    title: "Coordinated delivery",
    text: "One programme, one point of accountability. Architecture, structure, services and interiors move to a single coordinated schedule.",
  },
  {
    title: "Cross-disciplinary expertise",
    text: "Architects, engineers, site teams and specialist partners review the same model — clashes are solved on screen, not on site.",
  },
  {
    title: "Quality-focused execution",
    text: "Mock-ups, material approvals and staged inspections hold the finish to the standard that was drawn.",
  },
  {
    title: "Transparent communication",
    text: "Clear cost plans, regular progress reporting and decisions documented as they are made.",
  },
  {
    title: "Flexible engagement",
    text: "Commission the full journey from site to handover, or engage a single discipline — design only, build only, or interiors.",
  },
];
