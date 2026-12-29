import type { Project } from "@/config/types";

export const projectsSectionConfig = {
  title: "Work",
  liveButtonLabel: "Live site",
  sourceButtonLabel: "Source code",
};

const projectEntries = [
  {
    id: "studentstack",
    title: "StudentStack",
    tagline: "Student opportunities and benefits platform",
    description: "A student discovery platform indexing 600+ perks, credits, scholarships and internships across 15+ categories, with search, eligibility matching and an authenticated workspace.",
    image: "", imageAlt: "StudentStack", imageTone: "light",
    year: 2026, status: "building", category: "Full stack",
    tags: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Drizzle ORM"],
    order: 1, enabled: true,
  },
  {
    id: "ulpf",
    title: "ULPF",
    tagline: "Universal Log Pre-processing Framework",
    description: "An air-gapped log normalization pipeline supporting five vendor formats, validated OCSF schemas, a schema drift firewall and an Ollama-assisted parser copilot.",
    image: "", imageAlt: "ULPF", imageTone: "light",
    year: 2026, status: "shipped", category: "Security",
    tags: ["Python", "FastAPI", "Next.js 14", "PostgreSQL", "Vector", "Ollama", "Docker"],
    order: 2, enabled: true,
  },
  {
    id: "payment-gateway-checker",
    title: "Payment Gateway Checker",
    tagline: "Async Telegram bot for payment gateway detection",
    description: "An async Telegram bot that scans websites for 500+ payment gateways and security features, with confidence scoring, bulk uploads and tier-based user management.",
    image: "", imageAlt: "Payment Gateway Checker", imageTone: "light",
    year: 2026, status: "shipped", category: "Backend",
    tags: ["Python", "aiohttp", "SQLite", "aiogram", "Redis"],
    order: 3, enabled: true,
  },
  {
    id: "legalmind",
    title: "LegalMind",
    tagline: "Legal advisory AI",
    description: "A full-stack procurement and contract-risk analysis app with six concurrent AI agents per session and a multi-tab workspace for legal review.",
    image: "", imageAlt: "LegalMind", imageTone: "light",
    year: 2025, status: "shipped", category: "AI application",
    tags: ["Flask", "Full stack", "AI agents"],
    order: 4, enabled: true,
  },
] as const satisfies readonly Project[];

export type ProjectId = (typeof projectEntries)[number]["id"];
export const projectsConfig: readonly Project[] = projectEntries;
