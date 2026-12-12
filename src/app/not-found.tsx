import Link from "next/link";

export default function RootNotFound() {
  return (
    <main id="main" className="container-page py-28">
      <p className="eyebrow">404 · Not found</p>
      <h1 className="text-section text-fg mt-4 font-medium">This page doesn&apos;t exist.</h1>
      <p className="mt-6">
        <Link href="/" className="text-action underline underline-offset-4">
          Go to the homepage
        </Link>
      </p>
    </main>
  );
}
