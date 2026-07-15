import type { ProjectContent } from "../../types";

export default {
  title: "Plotify",
  theme: "dark",
  tags: ["react", "node", "postgresql", "javascript"],
  videoBorder: false,
  live: "https://github.com/Waleed-Hussain-Dev", // or a real link if they have one
  description:
    "Plotify is a full-stack ecommerce profit analytics platform built entirely solo over 18 months. Features include secure user authentication, live API integrations for real-time sales and order tracking, and an AI-powered CFO assistant for automated financial insights and profit calculations.",
} as const satisfies ProjectContent;
