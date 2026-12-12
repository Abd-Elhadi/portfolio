import Link from "next/link";
import { BookOpen } from "lucide-react";
import { interests, reading } from "@/data/exploring";
import { SectionHeader } from "@/components/ui/SectionHeader";

const statusLabel = {
  reading: "Reading",
  building: "Building",
  studying: "Studying",
  practicing: "Practicing",
} as const;
const bookStatus = {
  "reading-list": "On my reading list",
  reading: "Reading now",
  finished: "Finished",
} as const;

export function Exploring({
  index = "05",
  showNotebookLink = true,
  headingAs = "h2" as "h1" | "h2",
}) {
  return (
    <section aria-labelledby="exploring-title" className="container-page py-20 md:py-28">
      <SectionHeader
        index={index}
        eyebrow="Notebook"
        id="exploring-title"
        as={headingAs}
        title="Currently exploring."
        intro={
          <p>Questions I&apos;m working through right now, in projects, in class and on my own.</p>
        }
      />
      <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-8">
        <ol className="md:col-span-8 md:col-start-4">
          {interests.map((it, i) => (
            <li
              key={it.id}
              className="border-line grid grid-cols-[2.5rem_1fr] gap-x-4 border-t py-5 sm:grid-cols-[2.5rem_1fr_6rem]"
            >
              <span className="meta text-accent pt-1">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-fg text-lg">{it.title}</h3>
                <p className="text-fg-2 mt-1">{it.question}</p>
              </div>
              <span className="meta col-start-2 mt-2 sm:col-start-3 sm:mt-1 sm:text-end">
                {statusLabel[it.status]}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-12">
        <aside
          aria-labelledby="reading-title"
          className="border-line bg-surface/40 border p-6 md:col-span-8 md:col-start-4"
        >
          <h3 id="reading-title" className="eyebrow flex items-center gap-2">
            <BookOpen aria-hidden className="size-4" strokeWidth={1.5} /> On the desk
          </h3>
          <ul className="mt-4 space-y-4">
            {reading.map((b) => (
              <li key={b.title}>
                <p className="font-display text-fg text-xl">
                  <cite className="not-italic">{b.title}</cite>
                </p>
                <p className="text-fg-2">{b.authors}</p>
                <p className="text-fg-2 mt-2 text-sm">{b.note}</p>
                <p className="meta mt-2">{bookStatus[b.status]}</p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
      {showNotebookLink ? (
        <p className="mt-10 md:ms-[calc(25%+0.5rem)]">
          <Link
            href="/notes"
            className="text-action hover:text-action-hover link-underline font-medium"
          >
            Open the engineering notebook
          </Link>
        </p>
      ) : null}
    </section>
  );
}
