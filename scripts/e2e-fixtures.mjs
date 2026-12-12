#!/usr/bin/env node
/**
 * Adds a clearly labelled test résumé to /public for end-to-end runs when
 * no real one exists, and removes it afterwards. Never touches a real résumé.
 */
import fs from "node:fs";
import path from "node:path";

const target = path.join(process.cwd(), "public", "resume.pdf");
const marker = path.join(process.cwd(), "public", ".e2e-resume-fixture");
const mode = process.argv[2];

if (mode === "setup") {
  if (!fs.existsSync(target)) {
    fs.copyFileSync(path.join(process.cwd(), "tests", "fixtures", "resume.pdf"), target);
    fs.writeFileSync(marker, "created by e2e");
    console.log("e2e: added fixture résumé");
  }
} else if (mode === "teardown") {
  if (fs.existsSync(marker)) {
    fs.rmSync(target, { force: true });
    fs.rmSync(marker, { force: true });
    console.log("e2e: removed fixture résumé");
  }
}
