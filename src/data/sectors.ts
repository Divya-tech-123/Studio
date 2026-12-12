import type { Sector } from "@/types";

export const sectors: Sector[] = [
  {
    slug: "residential",
    title: "Residential",
    tagline: "Private homes, villas and residences.",
    description: "Homes designed around the people who live in them — light, privacy, climate and craft brought together from plot to key handover.",
    image: "/images/villa-day.webp",
    focus: ["Private villas", "Luxury residences", "Farmhouses", "Residential interiors"],
  },
  {
    slug: "commercial",
    title: "Commercial",
    tagline: "Workplaces, offices and mixed-use buildings.",
    description: "Commercial buildings planned for efficiency, flexibility and presence, with services coordinated for long-term performance.",
    image: "/images/tower-day.webp",
    focus: ["Office buildings", "Corporate interiors", "Retail & showrooms", "Mixed-use developments"],
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    tagline: "Hotels, resorts and restaurants.",
    description: "Guest experiences shaped by atmosphere and operational logic — from arrival sequence to back-of-house.",
    image: "/images/resort-dusk.webp",
    focus: ["Boutique hotels", "Resorts", "Restaurants & cafés", "Clubhouses"],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    tagline: "Clinics, diagnostics and care facilities.",
    description: "Calm, hygienic and highly serviced environments where planning supports clinical workflow and patient dignity.",
    image: "/images/clinic-day.webp",
    focus: ["Clinics", "Diagnostic centres", "Wellness facilities", "Healthcare interiors"],
  },
  {
    slug: "institutional",
    title: "Institutional",
    tagline: "Education, culture and civic spaces.",
    description: "Durable, generous buildings for learning and gathering, designed for daylight, ventilation and heavy daily use.",
    image: "/images/campus-day.webp",
    focus: ["Schools & campuses", "Training centres", "Cultural spaces", "Community buildings"],
  },
  {
    slug: "industrial",
    title: "Industrial",
    tagline: "Factories, warehouses and logistics.",
    description: "Robust industrial facilities delivered with structural efficiency, safe circulation and services planned around process.",
    image: "/images/industrial-day.webp",
    focus: ["Manufacturing units", "Warehousing", "Logistics facilities", "Administrative blocks"],
  },
];

export const getSector = (slug: string) => sectors.find((s) => s.slug === slug);
