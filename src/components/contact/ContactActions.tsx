import { Mail, UserPlus } from "lucide-react";
import { profile } from "@/config/profile";
import { buttonClass } from "@/components/ui/Button";
import { TrackedAnchor } from "@/components/ui/TrackedAnchor";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { CopyEmailButton } from "./CopyEmailButton";

export function ContactActions({ source }: { source: string }) {
  const email = profile.contact.email;
  return (
    <div className="space-y-8">
      {email ? (
        <div>
          <p className="eyebrow mb-2">Email</p>
          <TrackedAnchor
            href={`mailto:${email}`}
            event="contact_click"
            eventProps={{ source }}
            className="font-display text-fg hover:text-action link-underline text-2xl break-all md:text-3xl"
          >
            {email}
          </TrackedAnchor>
          <div className="mt-4 flex flex-wrap gap-3">
            <TrackedAnchor
              href={`mailto:${email}`}
              event="contact_click"
              eventProps={{ source }}
              className={buttonClass("primary")}
            >
              <Mail aria-hidden className="size-4" strokeWidth={1.75} />
              Send an email
            </TrackedAnchor>
            <CopyEmailButton email={email} />
          </div>
        </div>
      ) : null}
      <ul className="divide-line border-line divide-y border-y">
        {[
          {
            label: "LinkedIn",
            handle: `in/${profile.social.linkedin.handle}`,
            href: profile.social.linkedin.url,
            event: "linkedin_click" as const,
          },
          {
            label: "GitHub",
            handle: profile.social.github.handle,
            href: profile.social.github.url,
            event: "github_click" as const,
          },
        ].map((l) => (
          <li key={l.label}>
            <TrackedAnchor
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              event={l.event}
              eventProps={{ source }}
              className="group flex min-h-14 items-center justify-between gap-4 py-3"
            >
              <span className="text-fg group-hover:text-action">{l.label}</span>
              <span className="meta">
                {l.handle} ↗<span className="sr-only"> (opens in a new tab)</span>
              </span>
            </TrackedAnchor>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        <ResumeLink variant="secondary" source={source} />
        <TrackedAnchor
          href="/contact.vcf"
          download="Omar-Abdelhadi.vcf"
          event="vcard_download"
          eventProps={{ source }}
          className={buttonClass("secondary")}
        >
          <UserPlus aria-hidden className="size-4" strokeWidth={1.75} />
          Save contact
        </TrackedAnchor>
      </div>
    </div>
  );
}
