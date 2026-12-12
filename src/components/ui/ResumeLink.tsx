import { Download } from "lucide-react";
import { profile } from "@/config/profile";
import { hasResume } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { buttonClass } from "./Button";
import { TrackedAnchor } from "./TrackedAnchor";

type Props = {
  variant?: "primary" | "secondary" | "ghost";
  label?: string;
  className?: string;
  source: string;
};

/** One-click résumé download. Renders nothing until public/resume.pdf exists. */
export function ResumeLink({
  variant = "primary",
  label = "Download résumé",
  className,
  source,
}: Props) {
  if (!hasResume()) return null;
  return (
    <TrackedAnchor
      href={profile.resume.path}
      download={profile.resume.downloadName}
      event="resume_download"
      eventProps={{ source }}
      className={cn(buttonClass(variant), className)}
    >
      <Download aria-hidden className="size-4" strokeWidth={1.75} />
      {label}
      <span className="sr-only"> (PDF)</span>
    </TrackedAnchor>
  );
}
