"use client";

import { useRef, useState, type FormEvent } from "react";
import { contactSchema } from "@/lib/contact-schema";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Field = "name" | "email" | "organization" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = { kind: "idle" | "sending" | "success" | "error"; message?: string };

const inputClass =
  "mt-2 block w-full rounded-[3px] border border-line-strong bg-bg px-3 py-3 text-fg placeholder:text-muted focus-visible:border-action focus-visible:outline-2 focus-visible:outline-offset-0 aria-[invalid=true]:border-[#c0563f]";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Field;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string; fieldErrors?: Errors };
      if (!res.ok) {
        if (body.fieldErrors) setErrors(body.fieldErrors);
        setStatus({
          kind: "error",
          message: body.error ?? "Something went wrong. Please email me directly instead.",
        });
        return;
      }
      formRef.current?.reset();
      setStatus({
        kind: "success",
        message: "Thanks. Your message is on its way, and I'll reply by email.",
      });
    } catch {
      setStatus({
        kind: "error",
        message:
          "The message could not be sent. Please check your connection or email me directly.",
      });
    }
  }

  const field = (
    name: Field,
    label: string,
    opts: { type?: string; optional?: boolean; autoComplete?: string; textarea?: boolean } = {},
  ) => {
    const id = `contact-${name}`;
    const err = errors[name];
    const common = {
      id,
      name,
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? `${id}-error` : undefined,
      autoComplete: opts.autoComplete,
      required: !opts.optional,
      className: cn(inputClass, opts.textarea && "min-h-40 resize-y"),
    };
    return (
      <div>
        <label htmlFor={id} className="text-fg text-sm font-medium">
          {label}
          {opts.optional ? <span className="meta ms-2">optional</span> : null}
        </label>
        {opts.textarea ? (
          <textarea {...common} rows={6} />
        ) : (
          <input {...common} type={opts.type ?? "text"} />
        )}
        {err ? (
          <p id={`${id}-error`} className="mt-1.5 text-sm text-[#c0563f] dark:text-[#e8907c]">
            {err}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className="space-y-6"
      aria-describedby="contact-form-note"
    >
      <p id="contact-form-note" className="meta">
        All fields except organization are required.
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        {field("name", "Name", { autoComplete: "name" })}
        {field("email", "Email", { type: "email", autoComplete: "email" })}
      </div>
      {field("organization", "Organization", { optional: true, autoComplete: "organization" })}
      {field("message", "Message", { textarea: true })}
      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className={buttonClass("primary", "disabled:opacity-60")}
        >
          {status.kind === "sending" ? "Sending…" : "Send message"}
        </button>
        <p
          role="status"
          aria-live="polite"
          className={cn(
            "text-sm",
            status.kind === "error" ? "text-[#c0563f] dark:text-[#e8907c]" : "text-fg-2",
          )}
        >
          {status.message}
        </p>
      </div>
    </form>
  );
}
