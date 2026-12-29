import {
  bannerClientConfig,
  footerClientConfig,
  personalClientConfig,
  siteUrl,
  trazoColophonConfig as trazoColophon,
} from "@/config/site-client";
import { socialsConfig } from "@/config/socials";
import type {
  AboutGreetings,
  AboutItem,
  FooterConfig,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";

export const aboutGreetings: AboutGreetings = {
  morning: "Good morning !",
  afternoon: "Good afternoon !",
  evening: "Good evening !",
};

export const aboutItems: AboutItem[] = [
  {
    id: "build",
    lead: "I'm Shrey. I build full-stack applications",
    illustration: "browser",
    body: "from user interfaces and APIs to the databases behind them.",
  },
  {
    id: "share",
    lead: "I've led frontend engineering",
    illustration: "notebook",
    body: "across architecture, design systems and collaboration with product and backend teams.",
  },
  {
    id: "learn",
    lead: "I'm interested in AI and open source",
    illustration: "plane",
    body: "as well as competitive programming and hackathons.",
  },
];

export const footerConfig: FooterConfig = footerClientConfig;

export const trazoColophonConfig: TrazoColophonConfig = trazoColophon;

export const siteConfig: PortfolioConfig = {
  meta: {
    url: siteUrl,
    title: "Shrey Tripathi | Full Stack Developer",
    titleTemplate: "%s | Shrey Tripathi",
    shortTitle: "Shrey Tripathi",
    description:
      "Explore Shrey Tripathi's full-stack, frontend engineering and AI projects.",
    keywords: [
      "Shrey Tripathi",
      "Full Stack Developer",
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "C++",
      "AI agents",
      "India",
      "Portfolio",
    ],
    authors: [{ name: "Shrey Tripathi", url: siteUrl }],
    creator: "Shrey Tripathi",
    publisher: "Shrey Tripathi",
    classification: "Portfolio",
    category: "technology",
    locale: "en_US",
    ogImage: {
      url: "/opengraph-image?v=5",
      width: 1200,
      height: 630,
      alt: "Shrey Tripathi portfolio",
    },
    twitterCreator: "",
    icon: "/favicon.svg?v=2",
    appleIcon: "/apple-touch-icon.png?v=2",
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    manifest: {
      name: "Shrey Tripathi | Portfolio",
      short_name: "Shrey Tripathi",
      description: "Shrey Tripathi's full-stack and AI portfolio.",
      start_url: "/",
      display: "standalone",
      background_color: "#fafafa",
      theme_color: "#18181b",
      icons: [
        {
          src: "/favicon.ico?v=2",
          sizes: "any",
          type: "image/x-icon",
        },
        {
          src: "/android-chrome-192x192.png?v=2",
          sizes: "192x192",
          type: "image/png",
        },
        {
          src: "/android-chrome-512x512.png?v=2",
          sizes: "512x512",
          type: "image/png",
        },
      ],
    },
    robots: {
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      sitemap: `${siteUrl}/sitemap.xml`,
    },
    sitemap: [
      { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ],
  },
  personal: personalClientConfig,
  sectionOrder: [
    "experience",
    "projects",
    "education",
    "socials",
    "skills",
    "about",
    "activity",
    "bookshelf",
    "certifications",
  ],
  sectionFlags: {
    socials: true,
    skills: true,
    about: true,
    projects: true,
    bookshelf: true,
    certifications: true,
    activity: true,
    experience: true,
    education: true,
    services: false,
    workflow: false,
    github: false,
    contact: false,
  },
  banner: bannerClientConfig,
  about: {
    title: "Hello there !",
    body: aboutItems.map(({ lead, body }) => `${lead} ${body}`).join(" "),
  },
  services: {
    title: "What I build best",
    items: [
      "Founder-led SaaS MVPs with auth, onboarding, payments, dashboards, and admin tools.",
      "Internal tools and back-office workflows that need clear roles, clean data models, and fast delivery.",
      "Next.js products that need one strong feature shipped or a messy flow rebuilt without overengineering.",
    ],
  },
  workflow: {
    title: "How I run a project",
    items: [
      {
        label: "Scope",
        description:
          "We agree on one core workflow, fixed deliverables, and what is explicitly out of scope.",
        icon: "scope",
      },
      {
        label: "Communication",
        description:
          "You get short async updates, working demos, and clear blockers instead of vague progress.",
        icon: "communication",
      },
      {
        label: "Handoff",
        description:
          "I ship clean code, deployment support, and next-step recommendations after the first release.",
        icon: "handoff",
      },
    ],
  },
  contact: {
    title: "Follow the build, not just the launch",
    description:
      "On X, I share product progress, technical decisions, failed ideas, and the lessons that only appear after shipping.",
    pricing: [
      {
        label: "Minimum engagement",
        value: "$700",
        note: "A good fit for smaller scoped builds, feature sprints, or setup work.",
      },
      {
        label: "Typical MVP range",
        value: "$2.5k-$5k",
        note: "Most founder MVP builds land here once scope, integrations, and handoff are clear.",
      },
      {
        label: "How pricing works",
        value: "Final quote depends on scope",
        note: "Complex workflows, billing, roles, and admin tooling push projects higher.",
      },
    ],
    channels: socialsConfig.filter((item) =>
      ["email", "linkedin"].includes(item.id),
    ),
  },
  certifications: {
    title: "Certificates",
    items: [
      {
        id: "iit-ropar-ai",
        title: "Major Certification in Artificial Intelligence",
        domain: "IIT Ropar, in collaboration with Masai & NSDC",
        date: "Jan 2025 - Jun 2026 · Ref. IITRPRAI-CC6712",
      },
    ],
  },
};
