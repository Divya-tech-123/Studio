import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "architecture-planning",
    number: "01",
    title: "Architecture & Planning",
    short: "Site strategy, master planning and architecture shaped by context, climate and the way people live and work.",
    description:
      "Every project begins with the site — its orientation, light, climate and regulation. Our architects translate the brief into a clear spatial idea, then develop it through planning approvals and construction documentation with buildability considered from the first sketch.",
    image: "/images/massing-model.webp",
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
    image: "/images/construction.webp",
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
    image: "/images/interior-light.webp",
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
    image: "/images/landscape-court.webp",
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
    image: "/images/mep-ceiling.webp",
    capabilities: ["HVAC design coordination", "Electrical & lighting systems", "Plumbing & drainage", "Fire protection coordination", "Building automation", "Services clash detection"],
    deliverables: ["Coordinated services drawings", "Equipment schedules", "Testing & commissioning records"],
    delivery: "Coordinated by Studio R with licensed engineering consultants and installers.",
  },
  {
    slug: "finishing-specialist-works",
    number: "06",
    title: "Finishing & Specialist Works",
    short: "Stone, façade, metalwork and specialist finishes executed to the standard that was drawn.",
    description:
      "The final layer is where quality is most visible. We manage specialist trades — natural stone, façade systems, metal and glass, specialist coatings — through samples, mock-ups and approvals before installation.",
    image: "/images/stone-detail.webp",
    capabilities: ["Natural stone & cladding", "Façade & glazing systems", "Architectural metalwork", "Specialist coatings", "Mock-ups & sample approvals", "Snagging & handover"],
    deliverables: ["Approved samples & mock-ups", "Installation records", "Snag list close-out"],
    delivery: "Supervised by Studio R; executed by specialist trade partners.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
