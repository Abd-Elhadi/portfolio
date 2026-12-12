import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { profile } from "@/config/profile";
import { LinkButton } from "@/components/ui/Button";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { HeroVisual } from "./HeroVisual";

export function Availability({ className = "" }: { className?: string }) {
  if (!profile.availability.open) return null;
  return (
    <p className={`text-fg inline-flex items-center gap-2.5 text-sm ${className}`}>
      <span className="relative flex size-2" aria-hidden>
        <span className="bg-action absolute inline-flex size-full rounded-full opacity-50 [animation-duration:2.4s] [animation-iteration-count:3] motion-safe:animate-ping" />
        <span className="bg-action relative inline-flex size-2 rounded-full" />
      </span>
      {profile.availability.label}
    </p>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="border-line relative border-b">
      <div className="container-page grid gap-12 pt-14 pb-16 md:grid-cols-12 md:gap-8 md:pt-24 md:pb-24">
        <div className="md:col-span-7 lg:col-span-7">
          <p className="eyebrow mb-6">Hello, I&apos;m Omar.</p>
          <h1 id="hero-title" className="text-hero text-fg font-medium">
            Omar Abdelhadi<span className="text-accent">.</span>
          </h1>
          <p className="font-display text-fg-2 mt-5 text-2xl font-normal md:text-[1.75rem]">
            {profile.tagline}
          </p>
          <p className="prose-width text-fg-2 mt-8 text-lg">
            I&apos;m a software engineer based in the San Francisco Bay Area. I build full-stack
            applications, cloud-backed systems and AI-powered tools, and I&apos;m constantly
            exploring how technology can solve problems beyond the screen.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ResumeLink source="hero" />
            <LinkButton href="/work" variant="secondary">
              Explore my work
              <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
            </LinkButton>
            <LinkButton href="/contact" variant="ghost" className="ms-2">
              Get in touch
            </LinkButton>
          </div>
          <div className="border-line mt-12 border-t pt-6">
            <Availability />
            <dl className="mt-4 grid gap-y-1">
              <div className="flex gap-2">
                <dt className="sr-only">Location</dt>
                <dd className="meta">{profile.location.display}</dd>
              </div>
              {profile.workAuthorization.show
                ? profile.workAuthorization.lines.map((line, i) => (
                    <div key={line} className="flex gap-2">
                      <dt className="sr-only">{i === 0 ? "Work authorization" : "Sponsorship"}</dt>
                      <dd className="meta">{line}</dd>
                    </div>
                  ))
                : null}
            </dl>
          </div>
        </div>
        <div className="md:col-span-5 md:col-start-8 md:pt-4">
          {profile.photo.src ? (
            <figure className="border-line relative aspect-[4/5] overflow-hidden border">
              <Image
                src={profile.photo.src}
                alt={profile.photo.alt}
                fill
                priority
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </figure>
          ) : (
            <HeroVisual />
          )}
        </div>
      </div>
    </section>
  );
}
