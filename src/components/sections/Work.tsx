import { projects } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectFeature, ProjectRow } from "@/components/projects/ProjectFeature";

export function Work({ index = "02", headingAs = "h2" as "h1" | "h2" }) {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <section aria-labelledby="work-title" className="container-page py-20 md:py-28">
      <SectionHeader
        index={index}
        eyebrow="Work"
        id="work-title"
        as={headingAs}
        title="Things I've built."
        intro={
          <p>
            A selection of projects exploring full-stack engineering, distributed systems, cloud
            architecture and artificial intelligence.
          </p>
        }
      />
      <div className="mt-14 space-y-20">
        {featured.map((p, i) => (
          <ProjectFeature
            key={p.slug}
            project={p}
            flip={i % 2 === 1}
            headingLevel={headingAs === "h1" ? "h2" : "h3"}
          />
        ))}
      </div>
      {rest.length ? (
        <div className="mt-24">
          <p className="eyebrow mb-4">More projects</p>
          <ul className="border-line border-b">
            {rest.map((p) => (
              <ProjectRow key={p.slug} project={p} />
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
