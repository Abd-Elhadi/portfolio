import { skillGroups } from "@/data/skills";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Capabilities({ index = "04", headingAs = "h2" as "h1" | "h2" }) {
  return (
    <section aria-labelledby="capabilities-title" className="container-page py-20 md:py-28">
      <SectionHeader
        index={index}
        eyebrow="Skills"
        id="capabilities-title"
        as={headingAs}
        title="What I work with."
      />
      <dl className="border-line mt-12 border-b">
        {skillGroups.map((g) => (
          <div key={g.id} className="border-line grid gap-2 border-t py-5 md:grid-cols-12 md:gap-8">
            <dt className="meta md:col-span-3 md:pt-0.5">{g.title}</dt>
            <dd className="md:col-span-9">
              <ul className="text-fg flex flex-wrap gap-x-5 gap-y-1.5">
                {g.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
