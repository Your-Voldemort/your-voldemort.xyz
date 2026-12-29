import type { ProjectId } from "@/config/projects";
import type { Project, ProjectCaseStudy, ProjectLinks } from "@/config/types";

export type ProjectCaseStudyId = ProjectId;
export type ProjectCaseStudiesMap = Record<ProjectCaseStudyId, ProjectCaseStudy>;

export const projectCaseStudiesConfig: ProjectCaseStudiesMap = {
  studentstack: {
    techStack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Drizzle ORM"],
    features: [
      { title: "Student discovery", description: "Indexes 600+ perks, cloud credits, scholarships and internships across 15+ categories, with fuzzy search, filters, comparisons and eligibility matching." },
      { title: "Automated ingestion", description: "Cron pipelines collect from RSS, GitHub, vendor pages and Apify, with fingerprint deduplication, guarded link checks and signed weekly email digests." },
      { title: "Student workspace", description: "Includes an application tracker, verified reviews, deadline feeds, an admin curation queue and rate-limited public APIs." },
    ],
  },
  ulpf: {
    techStack: ["Python 3.12", "FastAPI", "Next.js 14", "PostgreSQL", "Vector", "Ollama", "Docker"],
    features: [
      { title: "Log normalization", description: "Ingests five vendor formats into validated OCSF schemas at 196 events per second, with a tamper-evident hash chain." },
      { title: "Schema drift firewall", description: "Quarantines type drift and provides a human-in-the-loop Ollama parser copilot with hot-reload replay." },
      { title: "SOC console", description: "A Next.js console supports CERT-In incident report generation." },
    ],
  },
  "payment-gateway-checker": {
    techStack: ["Python", "aiohttp", "SQLite", "aiogram", "Redis"],
    features: [
      { title: "Gateway and security detection", description: "Scans for 500+ payment gateways and security features with confidence scoring." },
      { title: "Operational tooling", description: "Includes tier-based user management, CSV bulk uploads and Redis-backed multi-instance deployment." },
      { title: "Caching", description: "LRU and TTL caching reduced redundant work by over 60%." },
    ],
  },
  legalmind: {
    techStack: ["Flask", "Full stack", "AI agents"],
    features: [
      { title: "Contract review workspace", description: "Chat, Contracts, Reports and Thinking Logs bring legal analysis into one workspace." },
      { title: "Parallel AI agents", description: "Runs six concurrent AI agents per session across 50+ AI-analyzed legal sessions, with an estimated 40% reduction in manual context-switching." },
    ],
  },
};

export function getProjectCaseStudy(projectId: Project["id"]): ProjectCaseStudy | undefined {
  return projectCaseStudiesConfig[projectId as ProjectCaseStudyId];
}

export function resolveProjectLinks(
  project: Pick<Project, "githubUrl" | "liveUrl">,
  caseStudy?: ProjectCaseStudy,
): ProjectLinks {
  return {
    githubUrl: caseStudy?.links?.githubUrl ?? project.githubUrl,
    liveUrl: caseStudy?.links?.liveUrl ?? project.liveUrl,
  };
}
