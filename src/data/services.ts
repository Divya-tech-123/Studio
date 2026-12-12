import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "architecture-planning",
    number: "01",
    title: "Architecture & Planning",
    short: "Site strategy, master planning and architecture shaped by context, climate and the way people live and work.",
    description:
      "Every project begins with the site — its orientation, light, climate and regulation. Our architects translate the brief into a clear spatial idea, then develop it through planning approvals and construction documentation with buildability considered from the first sketch.",
    image: "/images/massing-model.png",
    capabilities: ["Site analysis & feasibility", "Master planning", "Concept & schematic design", "Statutory approvals support", "Design development", "Construction documentation"],
    deliverables: ["Feasibility report", "Concept design package", "Approval drawings", "Good-for-construction drawing set"],
    delivery: "Led by the Studio R architecture team.",
  },
  {
    slug: "civil-construction",
    number: "02",
    title: "Civil Construction",
    short: "Foundations, structure and envelope built with disciplined site management and verified quality.",
    description:
      "From excavation to topping out, our construction teams manage sequencing, safety and quality on site. Structural work is executed against coordinated drawings, with staged inspections and testing recorded at every critical point.",
    image: "/images/construction.png",
    capabilities: ["Site preparation & excavation", "Foundations & substructure", "RCC & steel superstructure", "Masonry & envelope", "Site safety management", "Quality testing & inspection"],
    deliverables: ["Construction programme", "Method statements", "Quality & test records", "Progress reporting"],
    delivery: "Managed by Studio R site leadership with qualified contracting partners.",
  },
  {
    slug: "interior-design-execution",
    number: "03",
    title: "Interior Design & Execution",
    short: "Interiors conceived with the architecture — material, light and joinery resolved down to the last junction.",
    description:
      "Interiors are designed as a continuation of the building, not an afterthought. We resolve layouts, lighting, materials and bespoke joinery, then manage fabrication and installation so the finished space matches the approved design.",
    image: "/images/interior-light.png",
    capabilities: ["Space planning", "Material & finish selection", "Lighting design", "Bespoke joinery & furniture", "FF&E procurement", "Installation management"],
    deliverables: ["Interior concept", "Material & finish boards", "Joinery details", "Installed, snag-free interior"],
    delivery: "Designed in-house; fabrication with vetted joinery and furniture partners.",
  },
  {
    slug: "landscape-outdoor-design",
    number: "04",
    title: "Landscape & Outdoor Design",
    short: "Courtyards, gardens and outdoor rooms that extend the architecture and work with India's climate.",
    description:
      "We design landscapes that cool, shade and frame the building — planting suited to local climate, water features, hardscape and lighting that make outdoor space genuinely usable across seasons.",
    image: "/images/landscape-court.png",
    capabilities: ["Landscape master planning", "Hardscape design", "Climate-appropriate planting", "Water features", "Outdoor lighting", "Irrigation coordination"],
    deliverables: ["Landscape concept", "Planting & hardscape plans", "Outdoor lighting layout"],
    delivery: "Design-led by Studio R with specialist landscape contractors.",
  },
  {
    slug: "mep-engineering",
    number: "05",
    title: "MEP & Engineering",
    short: "Mechanical, electrical and plumbing systems coordinated with structure and interiors before they reach site.",
    description:
      "Services are planned alongside the architecture so ceilings stay clean, shafts are sized correctly and equipment is accessible. Our coordination process brings structural and MEP consultants into a single model to resolve clashes early.",
    image: "/images/mep-ceiling.png",
    capabilities: ["HVAC design coordination", "Electrical & lighting systems", "Plumbing & drainage", "Fire protection coordination", "Building automation", "Services clash detection"],
    deliverables: ["Coordinated services drawings", "Equipment schedules", "Testing & commissioning records"],
    delivery: "Coordinated by Studio R with licensed engineering consultants and installers.",
  },
  {
    slug: "northlight-works",
    title: "Northlight Works",
    category: "industrial",
    location: "Chennai, Tamil Nadu",
    year: "Sample",
    area: "2,40,000 sq ft",
    sample: true,
    summary: "A sawtooth-roof manufacturing hall lit by even north light.",
    description: "An illustrative manufacturing facility whose sawtooth roof delivers glare-free daylight to the production floor, paired with a compact administrative block.",
    scope: ["Architecture", "Structural steel", "Civil works", "MEP coordination"],
    approach: "North-facing roof glazing cuts daytime lighting loads across the production floor.",
    execution: "Steel portal frames were fabricated off-site and erected in sequence with the slab-on-grade.",
    challenges: "Planning loading, fire egress and future expansion within one site layout.",
    cover: "/images/industrial-day.png",
    gallery: ["/images/construction.png", "/images/construction-early.png"],
  },
  
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
