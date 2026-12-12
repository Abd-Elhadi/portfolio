import { profile } from "./profile";

const fallbackUrl = "https://omarabdelhadi.dev";

/** Canonical origin. Set NEXT_PUBLIC_SITE_URL in production (no trailing slash). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl).replace(/\/$/, "");

export const site = {
  url: siteUrl,
  title: `${profile.name} | Software Engineer in the San Francisco Bay Area`,
  titleTemplate: `%s | ${profile.name}`,
  description:
    "Explore Omar Abdelhadi's software engineering experience, full-stack projects, cloud architectures, AI systems and engineering interests.",
  concept: "Engineering Across Boundaries",
  locale: "en_US",
  /** Stable URL encoded in printed QR codes. Never rename. */
  connectPath: "/connect",
  /** Show draft notes and pending content markers. True in development only. */
  showDrafts: process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "true",
  analytics: {
    provider: (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER ?? "") as "" | "plausible" | "umami",
    domain: process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN ?? "",
    src: process.env.NEXT_PUBLIC_ANALYTICS_SRC ?? "",
    websiteId: process.env.NEXT_PUBLIC_ANALYTICS_WEBSITE_ID ?? "",
  },
} as const;

export function absoluteUrl(path = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
