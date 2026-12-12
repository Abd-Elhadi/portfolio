import { metrics, getExperience } from "@/data/experience";

export function Impact() {
  return (
    <section aria-labelledby="impact-title" className="border-line border-b">
      <div className="container-page py-14 md:py-16">
        <h2 id="impact-title" className="eyebrow mb-8">
          Selected outcomes from professional work
        </h2>
        <ul className="divide-line border-line grid grid-cols-1 divide-y border-y sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {metrics.map((m, i) => {
            const org = getExperience(m.experienceId)?.organization;
            return (
              <li
                key={m.id}
                className={
                  "py-6 sm:px-6 sm:first:ps-0 " +
                  (i % 2 === 1 ? "sm:border-line sm:border-s " : "") +
                  (i >= 2 ? "sm:border-line sm:border-t lg:border-t-0 " : "") +
                  (i === 2 ? "sm:ps-0 lg:border-s lg:ps-6 " : "") +
                  (i > 0 ? "lg:border-line lg:border-s" : "")
                }
              >
                <p className="font-display text-fg text-4xl font-medium tracking-tight md:text-5xl">
                  {m.value}
                </p>
                <p className="text-fg mt-2 font-medium">{m.label}</p>
                <p className="text-fg-2 mt-1 text-sm">{m.context}</p>
                {org ? <p className="meta mt-3">{org}</p> : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
