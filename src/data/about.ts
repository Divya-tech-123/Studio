export interface PhilosophyConviction {
  number: string;
  title: string;
  statement: string;
}

export interface ApproachStage {
  number: string;
  discipline: string;
  headline: string;
  summary: string;
  bridge: string;
  primaryImage: string;
  primaryAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
}

export interface CommitmentPillar {
  id: string;
  number: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  alt: string;
  caption: string;
}

export const ABOUT_MANIFESTO_LINES = [
  "Too many buildings lose their integrity in the handover between drawing and site.",
  "Studio R was formed to remove that divide — keeping architectural intent, engineering coordination, civil execution, and interiors inside one accountable practice.",
];

export const PHILOSOPHY_CONVICTIONS: PhilosophyConviction[] = [
  {
    number: "01",
    title: "Context precedes form",
    statement:
      "Site orientation, climate, daylight, and regulation shape the architecture long before style enters the conversation.",
  },
  {
    number: "02",
    title: "Buildable by design",
    statement:
      "Every drawing made in the studio is reviewed for sequence, structure, and cost by the people responsible for building it.",
  },
  {
    number: "03",
    title: "Honest materiality",
    statement:
      "Concrete, natural stone, timber, and glass are used for what they do best — tested through full-scale mock-ups on site.",
  },
  {
    number: "04",
    title: "Accountable delivery",
    statement:
      "Whether commissioned for the full design-build journey or a single discipline, clients work with one accountable team.",
  },
];

export const APPROACH_STAGES: ApproachStage[] = [
  {
    number: "01",
    discipline: "Planning",
    headline: "Reading the ground before drawing a line.",
    summary:
      "Every project begins with site survey, soil, climate, and regulatory feasibility — turning ambitions and budget into a clear brief.",
    bridge: "Feasibility & Master Planning",
    primaryImage: "/images/massing-model.webp",
    primaryAlt: "Architectural massing and site planning model — visualisation",
    secondaryImage: "/images/landscape-court.webp",
    secondaryAlt: "Shaded courtyard and planted outdoor court — visualisation",
  },
  {
    number: "02",
    discipline: "Architecture",
    headline: "Proportion, light, and climate working together.",
    summary:
      "Massing studies and spatial concepts evolve into developed architectural drawings shaped for Indian climates and long-term use.",
    bridge: "Concept to Construction Documentation",
    primaryImage: "/images/villa-day.webp",
    primaryAlt: "Cantilevered concrete and glass residence in daylight — visualisation",
    secondaryImage: "/images/facade-fins.webp",
    secondaryAlt: "Deep vertical concrete façade fins calibrated for shade — visualisation",
  },
  {
    number: "03",
    discipline: "Engineering",
    headline: "Clashes solved on screen, never on site.",
    summary:
      "Structural and mechanical, electrical, and plumbing systems are coordinated inside a single model alongside the architecture.",
    bridge: "Structure & MEP Coordination",
    primaryImage: "/images/mep-ceiling.webp",
    primaryAlt: "Coordinated mechanical and lighting ceiling services — visualisation",
    secondaryImage: "/images/construction-early.webp",
    secondaryAlt: "Early-stage concrete structural frame — visualisation",
  },
  {
    number: "04",
    discipline: "Construction",
    headline: "Execution disciplined by the drawing.",
    summary:
      "Site teams build to one shared programme with staged structural inspections, safety protocols, and regular progress reporting.",
    bridge: "Civil Works & Site Management",
    primaryImage: "/images/construction.webp",
    primaryAlt: "Reinforced concrete superstructure under construction — visualisation",
    secondaryImage: "/images/stone-detail.webp",
    secondaryAlt: "Full-scale natural stone junction and surface detail — visualisation",
  },
  {
    number: "05",
    discipline: "Interiors",
    headline: "Spaces conceived from the inside out.",
    summary:
      "Interior layouts, lighting, bespoke joinery, and landscape courtyards are resolved as a seamless continuation of the building.",
    bridge: "Joinery, Lighting & Handover",
    primaryImage: "/images/interior-warm.webp",
    primaryAlt: "Timber-lined architectural living pavilion — visualisation",
    secondaryImage: "/images/interior-light.webp",
    secondaryAlt: "Calm daylit architectural interior space — visualisation",
  },
];

export const COMMITMENT_PILLARS: CommitmentPillar[] = [
  {
    id: "materiality",
    number: "01",
    title: "Material Mock-Ups & Craft",
    kicker: "Tested at full scale",
    description:
      "Stone varies from block to block, and light alters every junction. Full-size sample panels on site align client, architect, and artisan before installation begins.",
    image: "/images/stone-detail.webp",
    alt: "Natural stone cladding and architectural material junction — visualisation",
    caption: "Plate 01 · Natural Stone & Junction Study",
  },
  {
    id: "precision",
    number: "02",
    title: "Spatial Light & Geometry",
    kicker: "Resolved to the millimetre",
    description:
      "Clean stairwells, flush thresholds, and quiet ceilings are never accidental — they are the direct result of resolving structure and services before finishes begin.",
    image: "/images/stair-light.webp",
    alt: "Daylit architectural staircase and concrete volume — visualisation",
    caption: "Plate 02 · Daylight & Structural Threshold",
  },
  {
    id: "coordination",
    number: "03",
    title: "Concealed Engineering Discipline",
    kicker: "Aligned under one programme",
    description:
      "Studio R leads architecture, interiors, coordination, and site management, integrating vetted specialist partners for glazing, stone, MEP, and landscape under one standard.",
    image: "/images/mep-ceiling.webp",
    alt: "Clean coordinated ceiling plane and integrated services — visualisation",
    caption: "Plate 03 · Coordinated Services Plane",
  },
];
