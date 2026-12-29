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
    id: "email", platform: "Email", handle: "shreytrip2005@gmail.com",
    href: "mailto:shreytrip2005@gmail.com", icon: "gmail",
    action: "mailto", tooltipDefault: "Send email", order: 3, enabled: true,
  },
  {
    id: "work-email", platform: "Work email", handle: "shreyatworks07@gmail.com",
    href: "mailto:shreyatworks07@gmail.com", icon: "gmail",
    action: "mailto", tooltipDefault: "Send email", order: 4, enabled: true,
  },
];
