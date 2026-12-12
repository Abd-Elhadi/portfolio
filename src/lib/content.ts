import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { site } from "@/config/site";

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

const noteFrontmatter = z.object({
  title: z.string().min(1),
  topic: z.string().default(""),
  status: z.enum(["draft", "published"]).default("draft"),
  date: z.string().default(""),
  summary: z.string().default(""),
});

export type NoteMeta = z.infer<typeof noteFrontmatter> & { slug: string };

function readDir(dir: string) {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full).filter((f) => f.endsWith(".mdx"));
}

export function getProjectSource(slug: string): string | null {
  const file = path.join(CONTENT_DIR, "projects", `${slug}.mdx`);
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
}

export function getAllNotes(): NoteMeta[] {
  return readDir("notes")
    .map((file) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, "notes", file), "utf8");
      const { data } = matter(raw);
      const parsed = noteFrontmatter.parse(data);
      // A note is only published when it is marked published AND has a date and summary.
      const complete =
        parsed.status === "published" && Boolean(parsed.date) && Boolean(parsed.summary);
      return {
        ...parsed,
        status: complete ? "published" : "draft",
        slug: file.replace(/\.mdx$/, ""),
      } as NoteMeta;
    })
    .sort((a, b) => (b.date || "").localeCompare(a.date || "") || a.title.localeCompare(b.title));
}

export function getPublishedNotes() {
  return getAllNotes().filter((n) => n.status === "published");
}

export function getDraftNotes() {
  return getAllNotes().filter((n) => n.status === "draft");
}

/** Notes that should have a page: published ones, plus drafts outside production. */
export function getRoutableNotes() {
  return getAllNotes().filter((n) => n.status === "published" || site.showDrafts);
}

export function getNote(slug: string): { meta: NoteMeta; body: string } | null {
  const note = getAllNotes().find((n) => n.slug === slug);
  if (!note) return null;
  if (note.status !== "published" && !site.showDrafts) return null;
  const raw = fs.readFileSync(path.join(CONTENT_DIR, "notes", `${slug}.mdx`), "utf8");
  return { meta: note, body: matter(raw).content };
}
