"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav } from "@/config/navigation";
import { cn } from "@/lib/cn";

export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({ className }: { className?: string }) {
  const pathname = usePathname() ?? "/";
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {primaryNav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group inline-flex min-h-11 items-center px-3 text-[0.9375rem] transition-colors duration-200",
                active ? "text-fg" : "text-fg-2 hover:text-fg",
              )}
            >
              <span className={cn("link-underline", active && "bg-[length:100%_1px]")}>
                {item.label}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
