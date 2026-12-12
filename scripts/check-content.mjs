#!/usr/bin/env node
/**
 * Pre-deploy content audit. Lists what Omar still needs to supply.
 * Exits non-zero with --strict when anything required is missing.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const strict = process.argv.includes("--strict");
const missing = [];
const warn = [];

if (!fs.existsSync(path.join(root, "public", "resume.pdf")))
  missing.push("public/resume.pdf (résumé buttons are hidden until it exists)");
if (!process.env.NEXT_PUBLIC_CONTACT_EMAIL)
  missing.push("NEXT_PUBLIC_CONTACT_EMAIL (email links are hidden until set)");
if (!process.env.NEXT_PUBLIC_SITE_URL)
  missing.push("NEXT_PUBLIC_SITE_URL (canonical URLs, sitemap and OG tags use localhost)");

const profileSrc = fs.readFileSync(path.join(root, "src/config/profile.ts"), "utf8");
if (/photo:\s*{\s*src:\s*""/.test(profileSrc))
  warn.push("profile.photo.src is empty (abstract visual shown instead)");

const projectsSrc = fs.readFileSync(path.join(root, "src/data/projects.ts"), "utf8");
const unverified = (projectsSrc.match(/verified:\s*false/g) ?? []).length;
if (unverified)
  warn.push(`${unverified} project link(s) marked verified: false (hidden in production)`);

const pending = [];
for (const dir of ["src/content/projects", "src/content/notes"]) {
  for (const f of fs.readdirSync(path.join(root, dir))) {
    if (fs.readFileSync(path.join(root, dir, f), "utf8").includes("<Pending>"))
      pending.push(`${dir}/${f}`);
  }
}
if (pending.length)
  warn.push(
    `${pending.length} content file(s) contain <Pending> blocks (hidden in production):\n    ${pending.join("\n    ")}`,
  );

console.log("\nContent check\n");
for (const m of missing) console.log(`  ✗ ${m}`);
for (const w of warn) console.log(`  • ${w}`);
if (!missing.length && !warn.length) console.log("  ✓ Nothing missing.");
console.log("\nSee CONTENT_CHECKLIST.md for details.\n");
if (strict && missing.length) process.exit(1);
