import { compileMDX } from "next-mdx-remote/rsc";
import type { ReactNode } from "react";
import { Pending } from "@/components/ui/Pending";

type Components = Record<string, (props: { children?: ReactNode }) => ReactNode>;

export async function renderMdx(source: string, components: Components = {}) {
  const { content } = await compileMDX({
    source,
    options: { parseFrontmatter: true, blockJS: true, blockDangerousJS: true },
    components: { Pending, ...components },
  });
  return content;
}
