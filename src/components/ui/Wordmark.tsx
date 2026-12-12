import Link from "next/link";
import { cn } from "@/lib/cn";

/** "Omar." with the period in the accent gold. The period is the brand mark. */
export function Wordmark({ className, asLink = true }: { className?: string; asLink?: boolean }) {
  const mark = (
    <span className={cn("font-display text-fg text-xl font-semibold tracking-tight", className)}>
      Omar<span className="text-accent">.</span>
    </span>
  );
  if (!asLink) return mark;
  return (
    <Link href="/" aria-label="Omar Abdelhadi, home" className="inline-flex min-h-11 items-center">
      {mark}
    </Link>
  );
}
