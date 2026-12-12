import type { Insight, ProcessStep, Testimonial } from "@/types";

export const processSteps: ProcessStep[] = [
  { number: "01", title: "Discovery & Brief", text: "We listen first — ambitions, budget, timeline and how the space must work — and turn it into a clear written brief.", outputs: ["Project brief", "Initial budget range", "Engagement proposal"] },
  { number: "02", title: "Site Assessment", text: "Survey, soil and regulatory checks establish what the site allows and what it asks of the design.", outputs: ["Site survey", "Regulatory review", "Feasibility notes"] },
  { number: "03", title: "Concept & Planning", text: "Spatial ideas are explored through sketches, models and massing until one direction clearly answers the brief.", outputs: ["Concept design", "Massing studies", "Preliminary cost plan"] },
  { number: "04", title: "Design Development", text: "The concept is refined with materials, structure and interiors, and prepared for statutory approvals.", outputs: ["Developed drawings", "Material palette", "Approval submissions"] },
  { number: "05", title: "Engineering & Coordination", text: "Structural and MEP design are coordinated in a single model so conflicts are resolved before construction.", outputs: ["Coordinated drawing set", "Clash reports", "Tender / work packages"] },
  { number: "06", title: "Construction & Execution", text: "Site teams build to a shared programme with staged inspections, mock-ups and regular reporting.", outputs: ["Construction programme", "Quality records", "Progress reports"] },
  { number: "07", title: "Handover & Completion", text: "Testing, snagging and documentation close the project — then we hand over a building ready to live in.", outputs: ["Snag close-out", "As-built documentation", "Operation manuals"] },
];

/** Only entries with verified: true are shown. With none verified, the section is hidden. */
export const testimonials: Testimonial[] = [];

export const insights: Insight[] = [
  {
    slug: "why-design-build-reduces-risk",
    title: "Why design-build reduces risk on complex projects",
    category: "Design-Build",
    date: "2026-11-18",
    readTime: "6 min read",
    excerpt: "When the people drawing the building also answer for building it, decisions are tested against cost and sequence much earlier.",
    image: "/images/construction.webp",
    body: [
      { text: "In a traditional procurement route, design and construction are separate contracts. Gaps between them — an unresolved junction, a service route without space — are discovered on site, where they cost the most to fix." },
      { heading: "One line of accountability", text: "An integrated design-build team carries a single responsibility from brief to handover. Buildability, cost and programme are reviewed during design rather than after tender." },
      { heading: "Earlier coordination", text: "Structural and MEP consultants work in the same model as the architects. Clashes are found on screen, and site teams receive drawings that have already been tested." },
      { heading: "When it fits best", text: "Design-build suits clients who value a single point of contact and predictable delivery. It still relies on clear briefs, honest cost planning and documented decisions." },
    ],
  },
  {
    slug: "designing-for-indian-climates",
    title: "Designing for India's climates: shade before machines",
    category: "Architecture",
    date: "2026-10-30",
    readTime: "5 min read",
    excerpt: "Deep overhangs, screens and courtyards can do much of the work air-conditioning is usually asked to do.",
    image: "/images/facade-fins.webp",
    body: [
      { text: "India spans hot-dry, warm-humid, composite and temperate climates. Each asks for a different architectural response, but most begin with keeping direct sun off glass." },
      { heading: "Orientation and screens", text: "Fins, jaalis and deep reveals tuned to each façade reduce solar gain while preserving daylight and views." },
      { heading: "Courtyards and air movement", text: "Courtyards and stack ventilation draw air through a plan, cooling spaces passively for much of the year." },
    ],
  },
  {
    slug: "material-mockups-matter",
    title: "Why material mock-ups matter",
    category: "Execution",
    date: "2026-09-22",
    readTime: "4 min read",
    excerpt: "A full-size sample panel on site settles questions that drawings and renders cannot.",
    image: "/images/stone-detail.webp",
    body: [
      { text: "Stone varies from block to block. Joints read differently at full scale. Light changes everything. A mock-up lets client, designer and installer agree on the standard before work begins." },
      { heading: "What we mock up", text: "Stone cladding, façade junctions, joinery corners and specialist finishes — anywhere the finish is the design." },
    ],
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

/** General answers only — no prices or timelines are promised. */
export const faqs = [
  {
    q: "Can I hire Studio R for just one part of the project?",
    a: "Yes. You can commission the full design-build journey, or only architecture, only construction, or only interiors. We'll suggest what makes sense once we understand your site and brief.",
  },
  {
    q: "How much will my project cost?",
    a: "Cost depends on location, size, specification and site conditions. After a first conversation and site visit we prepare a preliminary cost plan, then refine it as the design develops — so you see the numbers before you commit to each stage.",
  },
  {
    q: "How long does a typical project take?",
    a: "It varies with scope and approvals. A clear programme is agreed at the planning stage, and progress is reported against it throughout construction.",
  },
  {
    q: "Do you work outside our home city?",
    a: "We take on projects across India. For sites further away we plan visits, local partners and reporting so you always know what is happening on site.",
  },
  {
    q: "Who will I deal with day to day?",
    a: "You'll have one project lead who coordinates design, engineering and site work, and keeps you updated. Specialist trades work under our direction, so you don't have to manage them separately.",
  },
  {
    q: "What do I need to get started?",
    a: "Just the basics: where the site is, what you'd like to build, a rough budget and timeline. Drawings or photos help if you have them, but they're not required.",
  },
];
