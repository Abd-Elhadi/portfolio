"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import { useEffect, useRef } from "react";
import { primaryNav } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { track } from "@/lib/analytics";
import { isActive } from "./NavLinks";

type Props = { resume: { href: string; downloadName: string } | null };

/** Compact navigation for small screens, built on the native <dialog> element. */
export function MobileMenu({ resume }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname() ?? "/";

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        className="text-fg inline-flex size-11 items-center justify-center md:hidden"
      >
        <Menu aria-hidden className="size-5" strokeWidth={1.75} />
        <span className="sr-only">Open menu</span>
      </button>
      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Site menu"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="bg-bg text-fg m-0 ms-auto h-dvh max-h-none w-full max-w-sm p-0 backdrop:bg-black/50 open:flex open:flex-col"
      >
        <div className="border-line flex items-center justify-between border-b px-5 py-2">
          <span className="font-display text-xl font-semibold">
            Omar<span className="text-accent">.</span>
          </span>
          <button
            type="button"
            onClick={close}
            className="inline-flex size-11 items-center justify-center"
            autoFocus
          >
            <X aria-hidden className="size-5" strokeWidth={1.75} />
            <span className="sr-only">Close menu</span>
          </button>
        </div>
        <nav aria-label="Primary" className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="divide-line border-line divide-y border-y">
            <li>
              <Link
                href="/"
                aria-current={pathname === "/" ? "page" : undefined}
                className="font-display flex min-h-14 items-baseline gap-4 text-2xl"
              >
                <span className="meta w-6">00</span>Home
              </Link>
            </li>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={cn(
                    "font-display flex min-h-14 items-baseline gap-4 py-3 text-2xl",
                    isActive(pathname, item.href) ? "text-fg" : "text-fg-2",
                  )}
                >
                  <span className="meta w-6">{item.index}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {resume ? (
          <div className="border-line border-t p-5">
            <a
              href={resume.href}
              download={resume.downloadName}
              onClick={() => track("resume_download", { source: "mobile-menu" })}
              className="bg-action text-on-action flex min-h-12 w-full items-center justify-center gap-2 rounded-[3px] font-medium"
            >
              <Download aria-hidden className="size-4" strokeWidth={1.75} />
              Download résumé<span className="sr-only"> (PDF)</span>
            </a>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
