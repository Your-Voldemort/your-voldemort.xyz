import type { SocialLink } from "@/config/types";

export const socialSectionConfig = { title: "Socials" };

export const socialsConfig: SocialLink[] = [
  {
    id: "github", platform: "GitHub", handle: "@Your-Voldemort",
    href: "https://github.com/Your-Voldemort", icon: "github",
    action: "external", order: 1, enabled: true,
  },
  {
    id: "linkedin", platform: "LinkedIn", handle: "shrey-tripathi",
    href: "https://linkedin.com/in/shrey-tripathi", icon: "linkedin",
    action: "external", order: 2, enabled: true,
  },
  {
    id: "x", platform: "X", handle: "@EmperorOfAll_07",
    href: "https://x.com/EmperorOfAll_07", icon: "x",
    action: "external", order: 3, enabled: true,
  },
  {
    id: "work-email", platform: "Work email", handle: "shreyatworks07@gmail.com",
    href: "mailto:shreyatworks07@gmail.com", icon: "gmail",
    action: "mailto", tooltipDefault: "Send email", order: 4, enabled: true,
  },
];
