import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { formatMonth, isoMonth } from "@/lib/dates";
import { cn } from "@/lib/cn";
import { TagList } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { ProjectMotif } from "./ProjectMotif";

/**
 * Editorial project block: an asymmetric text spread (alternating sides)
 * above a full-width architecture figure.
 */
export function ProjectFeature({
  project,
  flip = false,
  headingLevel = "h3",
}: {
  project: Project;
  flip?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  return (
    <article aria-labelledby={`p-${project.slug}`} className="border-line border-t pt-10 md:pt-14">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className={cn("md:col-span-6", flip && "md:order-2 md:col-start-7")}>
          <div className="flex items-start justify-between gap-4">
            <p className="meta">
              <span className="text-accent">{project.index}</span> · {project.category}
            </p>
            <ProjectMotif
              motif={project.motif}
              tone={project.tone}
              className="size-14 shrink-0 md:hidden"
            />
          </div>
          <H id={`p-${project.slug}`} className="text-project text-fg mt-4 font-medium">
            <Link href={`/work/${project.slug}`} className="hover:text-action">
              {project.title}
            </Link>
          </H>
          <p className="meta mt-2">
            <time dateTime={isoMonth(project.date)}>{formatMonth(project.date, "long")}</time>
            {project.context ? <> · {project.context}</> : null}
          </p>
          <p className="text-fg-2 mt-5 text-lg">{project.summary}</p>
          <Link
            href={`/work/${project.slug}`}
            className="text-action hover:text-action-hover mt-6 inline-flex min-h-11 items-center gap-2 font-medium"
          >
            <span className="link-underline">
              Read the case study<span className="sr-only">: {project.title}</span>
            </span>
            <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
          </Link>
        </div>
        <div className={cn("md:col-span-5", flip ? "md:order-1 md:col-start-1" : "md:col-start-8")}>
          <div className="flex items-start justify-between gap-6">
            <ul className="text-fg-2 space-y-2 text-sm">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden className="bg-accent mt-[0.7em] h-px w-3 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
            <ProjectMotif
              motif={project.motif}
              tone={project.tone}
              className="hidden size-20 shrink-0 md:block"
            />
          </div>
          <div className="border-line mt-6 border-t pt-4">
            <TagList items={project.stack} label={`${project.title} technologies`} />
          </div>
        </div>
      </div>
      <Reveal className="mt-10">
        <ArchitectureDiagram
          spec={project.diagram}
          interactive={false}
          figureNumber={project.index}
        />
      </Reveal>
    </article>
  );
}

/** Compact row for secondary projects. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="border-line border-t">
      <Link
        href={`/work/${project.slug}`}
        className="group grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
      >
        <span className="meta md:col-span-2">
          <span className="text-accent">{project.index}</span> ·{" "}
          <time dateTime={isoMonth(project.date)}>{formatMonth(project.date)}</time>
        </span>
        <span className="md:col-span-4">
          <span className="font-display text-fg group-hover:text-action text-xl">
            {project.title}
          </span>
          <span className="meta block">{project.category}</span>
        </span>
        <span className="text-fg-2 text-sm md:col-span-5">{project.summary}</span>
        <span className="hidden justify-end md:col-span-1 md:flex">
          <ArrowRight
            aria-hidden
            className="text-fg-2 group-hover:text-action size-4 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.75}
          />
        </span>
      </Link>
    </li>
  );
}
