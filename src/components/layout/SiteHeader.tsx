import { profile } from "@/config/profile";
import { hasResume } from "@/lib/assets";
import { Wordmark } from "@/components/ui/Wordmark";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";

export function SiteHeader() {
  const resume = hasResume()
    ? { href: profile.resume.path, downloadName: profile.resume.downloadName }
    : null;
  return (
    <header className="border-line bg-bg/90 supports-[backdrop-filter]:bg-bg/80 sticky top-0 z-40 border-b backdrop-blur-sm">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Wordmark />
        <nav aria-label="Primary" className="hidden md:block">
          <NavLinks />
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <ResumeLink
            variant="secondary"
            label="Résumé"
            source="header"
            className="hidden min-h-10 px-4 text-sm sm:inline-flex"
          />
          <MobileMenu resume={resume} />
        </div>
      </div>
    </header>
  );
}
