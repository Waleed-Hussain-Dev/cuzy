export const social = [
  { url: "mailto:waleed.hussain.dev@gmail.com", name: "mail" },
  { url: "https://github.com/Waleed-Hussain-Dev", name: "github" },
  { url: "https://www.linkedin.com/in/waleed-hussain-plotify", name: "linkedin" },
  { url: "https://x.com/waleedhusaindev", name: "x" },
  { url: "https://www.instagram.com/waleed.hussain.dev/", name: "instagram" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
