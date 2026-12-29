import type { SkillCategoryConfig, SkillItem } from "@/config/types";

export const skillsSectionConfig = {
  title: "Stack",
  categories: [
    { id: "language", label: "Programming languages" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend and APIs" },
    { id: "databases", label: "Databases" },
    { id: "ai", label: "AI and data" },
    { id: "devops", label: "Tools" },
  ] as SkillCategoryConfig[],
};

export const skillsConfig: SkillItem[] = [
  { id: "python", name: "Python", icon: "python", category: "language", order: 1 },
  { id: "cpp", name: "C++", icon: "cpp", category: "language", order: 2 },
  { id: "c", name: "C", icon: "c", category: "language", order: 3 },
  { id: "javascript", name: "JavaScript", icon: "javascript", category: "language", order: 4 },
  { id: "typescript", name: "TypeScript", icon: "typescript", category: "language", order: 5 },
  { id: "sql", name: "SQL", icon: "sql", category: "language", order: 6 },
  { id: "react", name: "React", icon: "react", category: "frontend", order: 7 },
  { id: "nextjs", name: "Next.js", icon: "nextjs", category: "frontend", order: 8 },
  { id: "html5", name: "HTML", icon: "html5", category: "frontend", order: 9 },
  { id: "css3", name: "CSS", icon: "css3", category: "frontend", order: 10 },
  { id: "nodejs", name: "Node.js", icon: "nodejs", category: "backend", order: 11 },
  { id: "express", name: "Express.js", icon: "express", category: "backend", order: 12 },
  { id: "flask", name: "Flask", icon: "flask", category: "backend", order: 13 },
  { id: "django", name: "Django", icon: "django", category: "backend", order: 14 },
  { id: "fastapi", name: "FastAPI", icon: "fastapi", category: "backend", order: 15 },
  { id: "rest-apis", name: "REST APIs", icon: "rest-apis", category: "backend", order: 16 },
  { id: "mongodb", name: "MongoDB", icon: "mongodb", category: "databases", order: 17 },
  { id: "mysql", name: "MySQL", icon: "mysql", category: "databases", order: 18 },
  { id: "postgresql", name: "PostgreSQL", icon: "postgresql", category: "databases", order: 19 },
  { id: "supabase", name: "Supabase", icon: "supabase", category: "databases", order: 20 },
  { id: "pandas", name: "Pandas", icon: "pandas", category: "ai", order: 21 },
  { id: "numpy", name: "NumPy", icon: "numpy", category: "ai", order: 22 },
  { id: "agentic-ai", name: "AI agents", icon: "agentic-ai", category: "ai", order: 23 },
  { id: "git", name: "Git", icon: "git", category: "devops", order: 24 },
  { id: "docker", name: "Docker", icon: "docker", category: "devops", order: 25 },
  { id: "linux", name: "Linux / Unix", icon: "linux", category: "devops", order: 26 },
  { id: "vscode", name: "VS Code", icon: "vscode", category: "devops", order: 27 },
];
