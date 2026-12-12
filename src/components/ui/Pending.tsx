import type { ReactNode } from "react";
import { site } from "@/config/site";

/**
 * Marks content Omar still needs to supply. Visible in development as an
 * annotated box; renders nothing in production.
 */
export function Pending({ children }: { children: ReactNode }) {
  if (!site.showDrafts) return null;
  return (
    <aside
      data-pending
      className="border-accent/60 bg-surface text-fg-2 rounded-[3px] border border-dashed p-4 text-sm"
    >
      <p className="meta text-accent mb-1">CONTENT NEEDED · hidden in production</p>
      <div className="[&>p]:m-0">{children}</div>
    </aside>
  );
}
