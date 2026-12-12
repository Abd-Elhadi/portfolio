import { profile } from "@/config/profile";
import { siteUrl } from "@/config/site";

function escape(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\;");
}

/** vCard 3.0, the version with the widest phone and mail-client support. */
export function buildVCard(p = profile, url = siteUrl): string {
  const [first, ...rest] = p.name.split(" ");
  const last = rest.join(" ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escape(last)};${escape(first ?? "")};;;`,
    `FN:${escape(p.name)}`,
    `NICKNAME:${escape(p.preferredName)}`,
    `TITLE:${escape(p.role)}`,
    `ADR;TYPE=WORK:;;;;${escape(p.location.display.split(",")[0] ?? "")};${p.location.region};;${p.location.country}`,
    `URL:${url}`,
    `TEL;TYPE=CELL:${profile.contact.phone}`,
  ];
  if (p.contact.email) lines.push(`EMAIL;TYPE=INTERNET:${p.contact.email}`);
  if (p.contact.phone) lines.push(`TEL;TYPE=CELL:${p.contact.phone}`);
  lines.push(`X-SOCIALPROFILE;TYPE=linkedin:${p.social.linkedin.url}`);
  lines.push(`X-SOCIALPROFILE;TYPE=github:${p.social.github.url}`);
  lines.push(`NOTE:${escape(p.tagline)}`);
  lines.push("END:VCARD");
  return lines.join("\r\n") + "\r\n";
}
