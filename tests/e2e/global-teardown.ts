import { execFileSync } from "node:child_process";

export default function globalTeardown() {
  execFileSync("node", ["scripts/e2e-fixtures.mjs", "teardown"], { stdio: "inherit" });
}
