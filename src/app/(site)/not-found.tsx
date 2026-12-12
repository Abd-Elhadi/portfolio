import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-page py-28">
      <p className="eyebrow">404 · Not found</p>
      <h1 className="text-section text-fg mt-4 font-medium">This page doesn&apos;t exist.</h1>
      <p className="prose-width text-fg-2 mt-5 text-lg">
        It may have moved, or it may not be written yet.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <LinkButton href="/">Go home</LinkButton>
        <LinkButton href="/work" variant="secondary">
          See my work
        </LinkButton>
      </div>
    </section>
  );
}
