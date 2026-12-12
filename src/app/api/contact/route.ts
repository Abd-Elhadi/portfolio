import { contactSchema } from "@/lib/contact-schema";
import { contactFormConfig } from "@/lib/contact-config";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;

function clientKey(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
}

function escapeHtml(s: string) {
  return s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

export async function POST(req: Request) {
  if (!contactFormConfig.enabled) {
    return Response.json(
      { error: "The contact form is not enabled. Please use email." },
      { status: 404 },
    );
  }

  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return Response.json({ error: "Cross-origin requests are not allowed." }, { status: 403 });
  }

  const limited = rateLimit(`contact:${clientKey(req)}`, LIMIT, WINDOW_MS);
  if (!limited.ok) {
    return Response.json(
      { error: "Too many messages. Please try again later or email me directly." },
      {
        status: 429,
        headers: { "Retry-After": String(Math.ceil((limited.resetAt - Date.now()) / 1000)) },
      },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (key === "website") continue;
      fieldErrors[key] ??= issue.message;
    }
    // Honeypot filled: pretend success so bots learn nothing.
    if (parsed.error.issues.some((i) => i.path[0] === "website"))
      return Response.json({ ok: true });
    return Response.json(
      { error: "Please correct the highlighted fields.", fieldErrors },
      { status: 422 },
    );
  }

  const { name, email, organization, message } = parsed.data;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${contactFormConfig.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: contactFormConfig.from,
      to: [contactFormConfig.to],
      reply_to: email,
      subject: `Portfolio message from ${name}${organization ? ` (${organization})` : ""}`,
      text: `${message}\n\n${name} <${email}>${organization ? `\n${organization}` : ""}`,
      html: `<p>${escapeHtml(message).replace(/\n/g, "<br>")}</p><p>${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;${organization ? `<br>${escapeHtml(organization)}` : ""}</p>`,
    }),
  }).catch(() => null);

  if (!res || !res.ok) {
    return Response.json(
      { error: "The message could not be delivered. Please email me directly." },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
