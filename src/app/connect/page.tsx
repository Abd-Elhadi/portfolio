import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Briefcase, FolderOpen, Mail, UserPlus, Globe } from "lucide-react";
import { profile } from "@/config/profile";
import { hasResume } from "@/lib/assets";
import { pageMetadata } from "@/lib/metadata";
import { TrackedAnchor } from "@/components/ui/TrackedAnchor";
import { Availability } from "@/components/sections/Hero";

export const metadata = pageMetadata({
  title: "Connect",
  description:
    "Great to connect. Omar Abdelhadi, software engineer in the San Francisco Bay Area: résumé, LinkedIn, projects and contact.",
  path: "/connect",
});

const row =
  "group flex min-h-14 w-full items-center justify-between gap-4 border-b border-line px-1 text-[1.0625rem] text-fg transition-colors duration-150 active:bg-surface";

/**
 * Business-card landing page. The URL is printed in QR codes, so it must
 * never move. Kept to one screen, no navigation, minimal client JavaScript.
 */
export default function ConnectPage() {
  const email = profile.contact.email;
  const resume = hasResume();
  return (
    <main id="main" className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pt-8 pb-10">
      <header className="flex items-center justify-between">
        <span className="font-display text-lg font-semibold">
          Omar<span className="text-accent">.</span>
        </span>
        <span className="meta">{profile.location.short}</span>
      </header>

      <section aria-labelledby="connect-title" className="mt-10">
        {profile.photo.src ? (
          <Image
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={112}
            height={112}
            priority
            className="border-line mb-6 size-28 rounded-full border object-cover"
          />
        ) : null}
        <p className="eyebrow">Great to connect</p>
        <h1
          id="connect-title"
          className="font-display mt-3 text-[2.625rem] leading-none font-medium tracking-tight"
        >
          {profile.name}
          <span className="text-accent">.</span>
        </h1>
        <p className="text-fg mt-3 text-lg">{profile.role}</p>
        <p className="meta mt-1">{profile.location.display}</p>
        <p className="text-fg-2 mt-6">
          Great to connect with you. I&apos;m Omar, a software engineer building full-stack
          applications, cloud-backed systems and AI-powered tools. I&apos;m currently exploring new
          engineering opportunities and always interested in meaningful conversations.
        </p>
        <Availability className="mt-6" />
      </section>

      <nav aria-label="Connect with Omar" className="mt-8">
        {resume ? (
          <TrackedAnchor
            href={profile.resume.path}
            download={profile.resume.downloadName}
            event="resume_download"
            eventProps={{ source: "connect" }}
            className="bg-action text-on-action flex min-h-14 w-full items-center justify-center gap-2 rounded-[3px] text-[1.0625rem] font-medium"
          >
            <Download aria-hidden className="size-5" strokeWidth={1.75} />
            Download résumé<span className="sr-only"> (PDF)</span>
          </TrackedAnchor>
        ) : null}
        <ul className="border-line mt-4 border-t">
          <li>
            <TrackedAnchor
              href={profile.social.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              event="linkedin_click"
              eventProps={{ source: "connect" }}
              className={row}
            >
              <span className="flex items-center gap-3">
                <Briefcase aria-hidden className="text-fg-2 size-5" strokeWidth={1.5} />
                Connect on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </span>
              <ArrowRight aria-hidden className="text-fg-2 size-4" />
            </TrackedAnchor>
          </li>
          <li>
            <Link href="/work" className={row}>
              <span className="flex items-center gap-3">
                <FolderOpen aria-hidden className="text-fg-2 size-5" strokeWidth={1.5} />
                Explore projects
              </span>
              <ArrowRight aria-hidden className="text-fg-2 size-4" />
            </Link>
          </li>
          {email ? (
            <li>
              <TrackedAnchor
                href={`mailto:${email}`}
                event="contact_click"
                eventProps={{ source: "connect" }}
                className={row}
              >
                <span className="flex items-center gap-3">
                  <Mail aria-hidden className="text-fg-2 size-5" strokeWidth={1.5} />
                  Send an email
                </span>
                <ArrowRight aria-hidden className="text-fg-2 size-4" />
              </TrackedAnchor>
            </li>
          ) : null}
          <li>
            <TrackedAnchor
              href="/contact.vcf"
              download="Omar-Abdelhadi.vcf"
              event="vcard_download"
              eventProps={{ source: "connect" }}
              className={row}
            >
              <span className="flex items-center gap-3">
                <UserPlus aria-hidden className="text-fg-2 size-5" strokeWidth={1.5} />
                Save contact
              </span>
              <ArrowRight aria-hidden className="text-fg-2 size-4" />
            </TrackedAnchor>
          </li>
          <li>
            <Link href="/" className={row}>
              <span className="flex items-center gap-3">
                <Globe aria-hidden className="text-fg-2 size-5" strokeWidth={1.5} />
                Visit full website
              </span>
              <ArrowRight aria-hidden className="text-fg-2 size-4" />
            </Link>
          </li>
        </ul>
      </nav>

      <footer className="mt-auto pt-12">
        <p className="meta">{profile.brandStatement}</p>
      </footer>
    </main>
  );
}
