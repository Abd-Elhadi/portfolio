#!/usr/bin/env node
/** Copies static assets next to the standalone server so `npm start` works outside Docker. */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, ".next", "standalone");
if (!fs.existsSync(out)) process.exit(0);
fs.cpSync(path.join(root, "public"), path.join(out, "public"), { recursive: true });
fs.cpSync(path.join(root, ".next", "static"), path.join(out, ".next", "static"), {
  recursive: true,
});
console.log("standalone: copied public/ and .next/static");
