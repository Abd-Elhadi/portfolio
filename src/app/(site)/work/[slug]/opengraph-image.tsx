import { renderOg, ogSize } from "@/lib/og";
import { getProject, projects } from "@/data/projects";

export const alt = "Project case study by Omar Abdelhadi";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return renderOg({
    eyebrow: p ? `${p.index} · ${p.category}` : "Work",
    title: p?.title ?? "Work",
    subtitle: p?.summary.split(". ")[0] ?? "",
  });
}
