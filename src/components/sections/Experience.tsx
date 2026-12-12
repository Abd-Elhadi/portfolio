import { experience, metrics } from "@/data/experience";
import { formatMonth, isoMonth } from "@/lib/dates";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TagList } from "@/components/ui/Tag";

export function ExperienceList({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="border-line border-b">
      {experience.map((role) => {
        const roleMetrics = metrics.filter((m) => m.experienceId === role.id);
        const highlights = detailed ? role.highlights : role.highlights.slice(0, 3);
        return (
          <li
            key={role.id}
            id={role.id}
            className="border-line grid scroll-mt-24 gap-6 border-t py-10 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-3">
              <p className="meta">
                <time dateTime={isoMonth(role.start)}>{formatMonth(role.start)}</time>
                {" – "}
                {role.end ? (
                  <time dateTime={isoMonth(role.end)}>{formatMonth(role.end)}</time>
                ) : (
                  "Present"
                )}
              </p>
              <p className="meta mt-1">{role.location}</p>
            </div>
            <div className="md:col-span-9">
              <h3 className="text-project text-fg font-medium">
                {role.role}
                <span className="text-fg-2">, {role.organization}</span>
              </h3>
              <p className="meta mt-1">{role.descriptor}</p>
              <p className="prose-width text-fg-2 mt-4">{role.summary}</p>
              <ul className="prose-width text-fg-2 mt-5 space-y-2">
                {highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden className="bg-accent mt-[0.8em] h-px w-3 shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
              {roleMetrics.length ? (
                <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {roleMetrics.map((m) => (
                    <div key={m.id}>
                      <dt className="sr-only">{m.label}</dt>
                      <dd>
                        <span className="font-display text-fg text-2xl">{m.value}</span>{" "}
                        <span className="meta">{m.label}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              <div className="mt-6">
                <TagList items={role.stack} label={`Technologies used at ${role.organization}`} />
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function Experience({ index = "03" }: { index?: string }) {
  return (
    <section aria-labelledby="experience-title" className="container-page py-20 md:py-28">
      <SectionHeader
        index={index}
        eyebrow="Experience"
        id="experience-title"
        title="Where I've contributed."
      />
      <div className="mt-12">
        <ExperienceList />
      </div>
    </section>
  );
}
