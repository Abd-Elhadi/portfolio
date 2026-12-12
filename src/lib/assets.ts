import "server-only";
import fs from "node:fs";
import path from "node:path";

/** True when a file exists in /public. Evaluated at build time for static pages. */
export function publicFileExists(publicPath: string): boolean {
  const file = path.join(process.cwd(), "public", publicPath.replace(/^\//, ""));
  try {
    return fs.statSync(file).isFile();
  } catch {
    return false;
  }
}

export function hasResume() {
  return publicFileExists("/resume.pdf");
}
