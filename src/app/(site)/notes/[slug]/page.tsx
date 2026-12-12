import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote, getRoutableNotes } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";
import { pageMetadata } from "@/lib/metadata";
import { articleJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/layout/JsonLd";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  const notes = getRoutableNotes();
  // Next requires at least one param for a static dynamic route; the
  // placeholder renders a 404 because getNote() returns null for it.
  return notes.length ? notes.map((n) => ({ slug: n.slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  const meta = pageMetadata({
    title: note.meta.title,
    description: note.meta.summary || note.meta.title,
    path: `/notes/${slug}`,
  });
  return note.meta.status === "draft" ? { ...meta, robots: { index: false, follow: false } } : meta;
}

export default async function NotePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();
  const content = await renderMdx(note.body);

  return (
    <article aria-labelledby="note-title" className="container-page py-14 md:py-20">
      {note.meta.status === "published" ? <JsonLd data={articleJsonLd(note.meta)} /> : null}
      <nav aria-label="Breadcrumb" className="meta">
        <Link href="/notes" className="hover:text-fg link-underline">
          Notes
        </Link>
      </nav>
      <header className="mt-10 md:ms-[calc(25%+0.5rem)]">
        <p className="eyebrow">
          {note.meta.status === "draft" ? <span className="text-accent">Draft · </span> : null}
          {note.meta.topic}
          {note.meta.date ? (
            <>
              {" "}
              · <time dateTime={note.meta.date}>{note.meta.date}</time>
            </>
          ) : null}
        </p>
        <h1 id="note-title" className="prose-width text-section text-fg mt-4 font-medium">
          {note.meta.title}
        </h1>
        {note.meta.summary ? (
          <p className="prose-width text-fg-2 mt-5 text-lg">{note.meta.summary}</p>
        ) : null}
      </header>
      <div className="mdx mt-12 md:ms-[calc(25%+0.5rem)]">{content}</div>
    </article>
  );
}
