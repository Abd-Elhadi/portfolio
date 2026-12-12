import { education } from "@/data/education";
import { formatMonth, isoMonth } from "@/lib/dates";

export function EducationList() {
  return (
    <ul className="border-line border-b">
      {education.map((e) => (
        <li key={e.id} className="border-line grid gap-4 border-t py-8 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            {e.completion ? (
              <p className="meta">
                {e.status === "in-progress" ? "Expected " : ""}
                <time dateTime={isoMonth(e.completion)}>{formatMonth(e.completion, "long")}</time>
              </p>
            ) : null}
            {e.status === "in-progress" ? (
              <p className="meta border-line text-accent mt-1 inline-block border px-2">
                In progress
              </p>
            ) : null}
          </div>
          <div className="md:col-span-9">
            <h3 className="font-display text-fg text-xl">
              {e.degree} in {e.field}
            </h3>
            <p className="text-fg-2">
              {e.institution}
              <span className="meta ms-2">{e.location}</span>
            </p>
            {e.areas.length ? (
              <>
                <p className="eyebrow mt-5 mb-2">Areas of study</p>
                <ul className="text-fg-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  {e.areas.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
