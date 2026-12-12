import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
};

/** Numbered editorial section heading: "02 / WORK" above a display title. */
export function SectionHeader({
  index,
  eyebrow,
  title,
  intro,
  id,
  as: Tag = "h2",
  className,
}: Props) {
  return (
    <header className={cn("grid gap-6 md:grid-cols-12 md:gap-8", className)}>
      <p className="eyebrow md:col-span-3 md:pt-3" aria-hidden={Tag === "h2" ? undefined : true}>
        <span className="text-accent">{index}</span>
        <span className="text-line-strong mx-2">/</span>
        {eyebrow}
      </p>
      <div className="md:col-span-9">
        <Tag id={id} className="text-section text-fg font-medium">
          {title}
        </Tag>
        {intro ? <div className="prose-width text-fg-2 mt-5 text-lg">{intro}</div> : null}
      </div>
    </header>
  );
}
