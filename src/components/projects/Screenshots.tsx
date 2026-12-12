import Image from "next/image";
import type { Project } from "@/data/projects";

/** Real screenshots only. Renders nothing when none have been supplied. */
export function Screenshots({ project }: { project: Project }) {
  if (!project.images.length) return null;
  return (
    <div className="not-prose grid gap-6">
      {project.images.map((img) => (
        <figure key={img.src} className="border-line border">
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="(min-width: 1024px) 900px, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="meta border-line border-t px-4 py-2">{img.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}
