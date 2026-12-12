import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects, getProject, getAdjacentProjects } from "@/data/projects";
import { getProjectSource } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";
import { pageMetadata } from "@/lib/metadata";
import { formatMonth, isoMonth } from "@/lib/dates";
import { projectJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/layout/JsonLd";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { ProjectLinks, visibleLinks } from "@/components/projects/ProjectLinks";
import { ProjectMotif } from "@/components/projects/ProjectMotif";
import { Screenshots } from "@/components/projects/Screenshots";
import { TagList } from "@/components/ui/Tag";
import { TrackView } from "@/components/ui/TrackView";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const source = getProjectSource(slug);
  const { previous, next } = getAdjacentProjects(slug);
  const content = source
    ? await renderMdx(source, {
        Architecture: () => (
          <ArchitectureDiagram
            spec={project.diagram}
            figureNumber={project.index}
            className="mdx-wide my-10"
          />
        ),
        Screenshots: () => (
          <div className="mdx-wide">
            <Screenshots project={project} />
          </div>
        ),
      })
    : null;
  const hasLinks = visibleLinks(project).length > 0;

  return (
    <article aria-labelledby="case-title">
      <TrackView event="project_visit" props={{ project: project.slug }} />
      <JsonLd data={projectJsonLd(project)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Work", path: "/work" },
          { name: project.title, path: `/work/${project.slug}` },
        ])}
      />
      <header className="border-line border-b">
        <div className="container-page pt-10 pb-14 md:pt-14 md:pb-20">
          <nav aria-label="Breadcrumb">
            <ol className="meta flex gap-2">
              <li>
                <Link href="/work" className="hover:text-fg link-underline">
                  Work
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-fg">
                {project.index}
              </li>
            </ol>
          </nav>
          <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-8">
              <p className="eyebrow">
                <span className="text-accent">{project.index}</span> · {project.category}
              </p>
              <h1
                id="case-title"
                className="text-section text-fg mt-4 font-medium md:text-[3.5rem]"
              >
                {project.title}
              </h1>
              <p className="prose-width text-fg-2 mt-6 text-lg">{project.summary}</p>
            </div>
            <div className="hidden justify-end md:col-span-4 md:flex">
              <ProjectMotif motif={project.motif} tone={project.tone} className="size-40" />
            </div>
          </div>
          <dl className="border-line mt-12 grid gap-6 border-t pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="eyebrow">Date</dt>
              <dd className="text-fg mt-1">
                <time dateTime={isoMonth(project.date)}>{formatMonth(project.date, "long")}</time>
              </dd>
            </div>
            {project.context ? (
              <div>
                <dt className="eyebrow">Context</dt>
                <dd className="text-fg mt-1">{project.context}</dd>
              </div>
            ) : null}
            <div className="lg:col-span-2">
              <dt className="eyebrow">Stack</dt>
              <dd className="mt-2">
                <TagList items={project.stack} label={`${project.title} technologies`} />
              </dd>
            </div>
          </dl>
          {hasLinks ? (
            <div className="mt-8">
              <ProjectLinks project={project} />
            </div>
          ) : null}
        </div>
      </header>

      <div className="container-page py-14 md:py-20">
        <section aria-labelledby="overview-title" className="mx-auto max-w-[46rem]">
          <h2 id="overview-title" className="eyebrow">
            Overview
          </h2>
          <ul className="text-fg-2 mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden className="bg-accent mt-[0.8em] h-px w-3 shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        </section>
        <div className="mdx mx-auto mt-4 max-w-[46rem]">
          {content ?? (
            <ArchitectureDiagram
              spec={project.diagram}
              figureNumber={project.index}
              className="mdx-wide"
            />
          )}
          <Screenshots project={project} />
          {hasLinks ? (
            <>
              <h2>Source and demo</h2>
              <ProjectLinks project={project} />
            </>
          ) : null}
        </div>
      </div>

      <nav aria-label="More projects" className="container-page">
        <div className="border-line bg-line grid gap-px border sm:grid-cols-2">
          {previous ? (
            <Link href={`/work/${previous.slug}`} className="group bg-bg hover:bg-surface p-6">
              <span className="meta flex items-center gap-2">
                <ArrowLeft aria-hidden className="size-3.5" /> Previous
              </span>
              <span className="font-display text-fg group-hover:text-action mt-2 block text-xl">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span className="bg-bg hidden sm:block" />
          )}
          {next ? (
            <Link href={`/work/${next.slug}`} className="group bg-bg hover:bg-surface p-6 text-end">
              <span className="meta flex items-center justify-end gap-2">
                Next <ArrowRight aria-hidden className="size-3.5" />
              </span>
              <span className="font-display text-fg group-hover:text-action mt-2 block text-xl">
                {next.title}
              </span>
            </Link>
          ) : (
            <Link href="/work" className="group bg-bg hover:bg-surface p-6 text-end">
              <span className="meta">All projects</span>
              <span className="font-display text-fg group-hover:text-action mt-2 block text-xl">
                Back to work
              </span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
