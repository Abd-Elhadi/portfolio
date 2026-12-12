"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { track } from "@/lib/analytics";
import { buttonClass } from "@/components/ui/Button";

export function CopyEmailButton({ email, className }: { email: string; className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
      track("email_copy");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2500);
  }

  return (
    <>
      <button type="button" onClick={copy} className={buttonClass("secondary", className)}>
        {state === "copied" ? (
          <Check aria-hidden className="text-action size-4" strokeWidth={1.75} />
        ) : (
          <Copy aria-hidden className="size-4" strokeWidth={1.75} />
        )}
        {state === "copied" ? "Copied" : "Copy email"}
      </button>
      <span role="status" className="sr-only">
        {state === "copied"
          ? "Email address copied to clipboard."
          : state === "failed"
            ? `Copy failed. The address is ${email}.`
            : ""}
      </span>
    </>
  );
}
