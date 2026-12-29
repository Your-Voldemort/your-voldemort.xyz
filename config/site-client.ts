import type {
  FooterConfig,
  PersonalInfo,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";

export const siteUrl = "https://your-voldemort.xyz";

export const personalClientConfig: PersonalInfo = {
  fullName: "Shrey Tripathi",
  firstName: "Shrey",
  avatar: {
    src: "/images/profile-mascot-sticker.webp",
    alt: "Paper-cut avatar illustration",
    fallback: "ST",
  },
  location: {
    label: "Lucknow, Uttar Pradesh, India",
    timeZone: "Asia/Kolkata",
  },
  githubUsername: "Your-Voldemort",
  leetcodeUsername: "",
  tufUsername: "",
};

export const bannerClientConfig: PortfolioConfig["banner"] = {
  imageSrc: "/images/profile-banner-cutout.webp",
  imageAlt: "Paper cutouts of a keyboard, notebook, paper plane, and coffee cup",
  openSourceUrl: "https://github.com/Your-Voldemort/your-voldemort.xyz",
  openSourceTooltip: "This project is open source!",
  themeToggleLabel: "Toggle theme",
  themeShortcut: "D",
  themeTooltip: "Toggle theme",
  switchAudioSrc: "/switch.mp3",
};

export const footerClientConfig: FooterConfig = {
  quote: "Talk is cheap. Show me the code.",
  attribution: "Linus Torvalds",
  credit: "Made with <3 and lots of coffee.",
  artwork: {
    src: "/images/footer-garden-strip.webp",
    width: 1264,
    height: 600,
  },
};

export const trazoColophonConfig: TrazoColophonConfig = {
  label: "Explore the Trazo sticker library",
  ctaLabel: "Explore Trazo",
  href: "https://trazo.akoder.xyz/library?utm_source=akoder.xyz&utm_medium=referral&utm_campaign=portfolio_stickers&utm_content=site_colophon",
};
