import Link from "next/link";
import { Exploring } from "@/components/sections/Exploring";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getDraftNotes, getPublishedNotes } from "@/lib/content";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Notes",
  description:
    "Omar Abdelhadi's engineering notebook: what he is exploring in robotics, computer vision, multi-agent AI and distributed systems.",
  path: "/notes",
});

export default function NotesPage() {
  const published = getPublishedNotes();
  const drafts = getDraftNotes();
  return (
    <>
      <Exploring index="01" showNotebookLink={false} headingAs="h1" />
      <div className="border-line border-t" />
      <section aria-labelledby="notebook-title" className="container-page py-20 md:py-28">
        <SectionHeader
          index="02"
          eyebrow="Notebook"
          id="notebook-title"
          title="Engineering notebook."
          intro={
            <p>
              A working record of what I&apos;m learning. Entries are published when they are
              finished, not before.
            </p>
          }
        />
        <div className="mt-12 md:ms-[calc(25%+0.5rem)]">
          {published.length ? (
            <ul className="border-line border-b">
              {published.map((n) => (
                <li key={n.slug} className="border-line border-t">
                  <Link href={`/notes/${n.slug}`} className="group block py-6">
                    <span className="meta">
                      <time dateTime={n.date}>{n.date}</time> · {n.topic}
                    </span>
                    <span className="font-display text-fg group-hover:text-action mt-1 block text-xl">
                      {n.title}
                    </span>
                    <span className="text-fg-2 mt-1 block">{n.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-fg-2">No entries are published yet.</p>
          )}
          {drafts.length ? (
            <div className="mt-10">
              <p className="eyebrow mb-3">In progress</p>
              <ul className="border-line border-b">
                {drafts.map((n) => (
                  <li
                    key={n.slug}
                    className="border-line flex flex-col gap-1 border-t py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    {site.showDrafts ? (
                      <Link
                        href={`/notes/${n.slug}`}
                        className="text-fg-2 hover:text-fg link-underline"
                      >
                        {n.title}
                      </Link>
                    ) : (
                      <span className="text-fg-2">{n.title}</span>
                    )}
                    <span className="meta shrink-0">Draft · {n.topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
