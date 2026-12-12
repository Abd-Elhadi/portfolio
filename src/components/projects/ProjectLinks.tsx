import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { site } from "@/config/site";
import { buttonClass } from "@/components/ui/Button";

/** Only verified links render in production. */
export function visibleLinks(project: Project) {
  return [project.links.repo, project.links.demo].filter((l): l is NonNullable<typeof l> =>
    Boolean(l && l.url && (l.verified || site.showDrafts)),
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  const links = visibleLinks(project);
  if (!links.length) return null;
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map((l) => (
        <li key={l.url}>
          <a
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("secondary")}
          >
            {l.label}
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
            <span className="sr-only"> (opens in a new tab)</span>
            {!l.verified ? <span className="meta text-accent">unverified · dev only</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
