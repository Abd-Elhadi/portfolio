import { profile } from "@/config/profile";
import { absoluteUrl, site } from "@/config/site";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import type { Project } from "@/data/projects";

export function personJsonLd() {
  const current = experience.find((e) => e.end === null);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl("/#person"),
    name: profile.name,
    alternateName: [profile.preferredName, ...profile.alternateNames],
    jobTitle: profile.role,
    description: profile.supportingStatement,
    url: site.url,
    image: profile.photo.src ? absoluteUrl(profile.photo.src) : undefined,
    ...(profile.contact.email ? { email: `mailto:${profile.contact.email}` } : {}),
    address: {
      "@type": "PostalAddress",
      addressRegion: profile.location.region,
      addressCountry: profile.location.country,
    },
    knowsLanguage: profile.languages.map((l) => l.name),
    sameAs: [profile.social.github.url, profile.social.linkedin.url],
    alumniOf: education
      .filter((e) => e.status === "completed")
      .map((e) => ({ "@type": "CollegeOrUniversity", name: e.institution })),
    ...(current ? { worksFor: { "@type": "Organization", name: current.organization } } : {}),
    knowsAbout: [
      "Software engineering",
      "Full-stack development",
      "Cloud architecture",
      "Distributed systems",
      "Agentic AI systems",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: profile.name,
    url: site.url,
    author: { "@id": absoluteUrl("/#person") },
  };
}

export function projectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: absoluteUrl(`/work/${project.slug}`),
    dateCreated: project.date,
    keywords: project.stack.join(", "),
    genre: project.category,
    creator: { "@id": absoluteUrl("/#person") },
  };
}

export function articleJsonLd(note: {
  title: string;
  summary: string;
  date: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: note.title,
    description: note.summary,
    datePublished: note.date,
    url: absoluteUrl(`/notes/${note.slug}`),
    author: { "@id": absoluteUrl("/#person") },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
