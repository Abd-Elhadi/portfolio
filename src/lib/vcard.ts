import { profile } from "@/config/profile";
import { siteUrl } from "@/config/site";

function escape(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function buildVCard(p = profile, url = siteUrl): string {
  const [first, ...rest] = p.name.split(" ");
  const last = rest.join(" ");
  const phone = p.contact.phone.trim();

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escape(last)};${escape(first ?? "")};;;`,
    `FN:${escape(p.name)}`,
    `NICKNAME:${escape(p.preferredName)}`,
    `TITLE:${escape(p.role)}`,
    `ADR;TYPE=WORK:;;;${escape(p.location.display.split(",")[0] ?? "")};${p.location.region};;${p.location.country}`,
    `URL:${url}`,
  ];

  if (p.contact.email) {
    lines.push(`EMAIL;TYPE=INTERNET,PREF:${escape(p.contact.email)}`);
  }

  if (phone) {
    lines.push(`TEL;TYPE=CELL:${phone}`);
  }

  lines.push(
    `X-SOCIALPROFILE;TYPE=linkedin:${p.social.linkedin.url}`,
    `X-SOCIALPROFILE;TYPE=github:${p.social.github.url}`,
    `NOTE:${escape(p.tagline)}`,
    "END:VCARD",
  );

  return lines.join("\r\n") + "\r\n";
}
