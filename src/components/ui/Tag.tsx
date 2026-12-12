import type { ReactNode } from "react";

export function TagList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-x-3 gap-y-1.5">
      {items.map((item) => (
        <li key={item} className="meta">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Annotation({ children }: { children: ReactNode }) {
  return (
    <span className="meta before:bg-line-strong inline-flex items-center gap-2 before:h-px before:w-4">
      {children}
    </span>
  );
}
