import Link from "next/link";
import { profile } from "@/config/profile";
import { hasResume } from "@/lib/assets";
import { Wordmark } from "@/components/ui/Wordmark";
import { TrackedAnchor } from "@/components/ui/TrackedAnchor";
import { Year } from "@/components/ui/Year";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const links = [
    {
      label: "GitHub",
      href: profile.social.github.url,
      event: "github_click" as const,
      external: true,
    },
    {
      label: "LinkedIn",
      href: profile.social.linkedin.url,
      event: "linkedin_click" as const,
      external: true,
    },
    ...(profile.contact.email
      ? [
          {
            label: "Email",
            href: `mailto:${profile.contact.email}`,
            event: "contact_click" as const,
            external: false,
          },
        ]
      : []),
    ...(hasResume()
      ? [
          {
            label: "Résumé",
            href: profile.resume.path,
            event: "resume_download" as const,
            external: false,
          },
        ]
      : []),
  ];

  return (
    <footer className="border-line mt-32 border-t">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <Wordmark className="text-3xl" />
          <p className="text-fg-2 mt-3">{profile.tagline}</p>
          <p className="meta mt-6">{profile.location.display}</p>
          <p className="meta mt-1">
            Originally from {profile.origin}. Building wherever curiosity takes me.
          </p>
        </div>
        <nav aria-label="Elsewhere" className="md:col-span-3">
          <p className="eyebrow mb-3">Elsewhere</p>
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.label}>
                <TrackedAnchor
                  href={l.href}
                  event={l.event}
                  eventProps={{ source: "footer" }}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(l.label === "Résumé" ? { download: profile.resume.downloadName } : {})}
                  className="text-fg-2 hover:text-fg link-underline inline-flex min-h-9 items-center"
                >
                  {l.label}
                  {l.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </TrackedAnchor>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Site" className="md:col-span-3">
          <p className="eyebrow mb-3">Site</p>
          <ul className="space-y-1">
            {[
              ["About", "/about"],
              ["Work", "/work"],
              ["Experience", "/experience"],
              ["Notes", "/notes"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href!}
                  className="text-fg-2 hover:text-fg link-underline inline-flex min-h-9 items-center"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-page border-line flex flex-col gap-2 border-t py-6 sm:flex-row sm:justify-between">
        <p className="meta">
          © <Year buildYear={year} /> {profile.name}
        </p>
        <p className="meta">{profile.brandStatement}</p>
      </div>
    </footer>
  );
}
