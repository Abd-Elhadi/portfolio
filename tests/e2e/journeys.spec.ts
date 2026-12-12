import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = [
  "/",
  "/about",
  "/work",
  "/work/ai-interview-coach",
  "/work/pulse",
  "/work/spensepal",
  "/experience",
  "/notes",
  "/contact",
  "/connect",
];

test("homepage to résumé download", async ({ page, request }) => {
  await page.goto("/");
  const link = page
    .getByRole("main")
    .getByRole("link", { name: /download résumé/i })
    .first();
  await expect(link).toHaveAttribute("href", "/resume.pdf");
  await expect(link).toHaveAttribute("download", /\.pdf$/);
  const res = await request.get("/resume.pdf");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("pdf");
  // Résumé is one click from every page, via the header.
  await page.goto("/notes");
  await expect(page.getByRole("banner").getByRole("link", { name: /résumé/i })).toBeVisible();
});

test("homepage to project case study", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /read the case study.*ai interview coach/i }).click();
  await expect(page).toHaveURL(/\/work\/ai-interview-coach$/);
  await expect(page.getByRole("heading", { level: 1, name: "AI Interview Coach" })).toBeVisible();
  await expect(page.getByText(/FIG\. 01/).first()).toBeVisible();
  await page.getByRole("link", { name: /next/i }).click();
  await expect(page).toHaveURL(/\/work\/pulse$/);
});

test("theme switching persists across reloads", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByTestId("theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("system preference sets the initial theme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/about");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("contact form validates on the client and the server", async ({ page, request }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: /send message/i }).click();
  await expect(page.getByLabel(/^name/i)).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText(/please enter your name/i)).toBeVisible();

  const bad = await request.post("/api/contact", {
    data: { name: "A", email: "x", message: "hi" },
  });
  expect(bad.status()).toBe(422);
  const body = await bad.json();
  expect(Object.keys(body.fieldErrors)).toEqual(
    expect.arrayContaining(["name", "email", "message"]),
  );

  const bot = await request.post("/api/contact", {
    data: {
      name: "Bot",
      email: "b@example.com",
      message: "Buy things now please",
      website: "spam",
    },
  });
  expect(bot.status()).toBe(200);
});

test("keyboard: skip link moves focus to main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: /skip to content/i });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("keyboard: diagram nodes are reachable and describe themselves", async ({ page }) => {
  await page.goto("/work/pulse");
  const node = page.getByRole("button", { name: /^REST API/ });
  await node.focus();
  await expect(page.locator("[aria-live=polite]").filter({ hasText: "REST API." })).toBeVisible();
});

test("no broken internal links", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href") ?? ""));
    for (const href of hrefs)
      if (href.startsWith("/") && !href.startsWith("//")) seen.add(href.split("#")[0]!);
  }
  for (const href of seen) {
    const res = await request.get(href || "/");
    expect(res.status(), href).toBeLessThan(400);
  }
});

test("projects without screenshots or public links render cleanly", async ({ page }) => {
  for (const slug of ["spensepal", "employee-expense-management", "react-book-library"]) {
    await page.goto(`/work/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const broken = await page.$$eval(
      "img",
      (imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0).length,
    );
    expect(broken).toBe(0);
    await expect(page.getByRole("heading", { name: "Source and demo" })).toHaveCount(0);
  }
  // Unverified links stay hidden in production.
  await page.goto("/work/ai-interview-coach");
  await expect(page.locator('a[href*="github.com/Abd-Elhadi/ai-interview-coach"]')).toHaveCount(0);
});

test("draft notes and pending content are not exposed in production", async ({ page, request }) => {
  await page.goto("/notes");
  await expect(page.getByText(/in progress/i).first()).toBeVisible();
  const res = await request.get("/notes/why-distributed-systems-are-difficult");
  expect(res.status()).toBe(404);
  for (const path of pages) {
    await page.goto(path);
    await expect(page.locator("[data-pending]")).toHaveCount(0);
    await expect(page.getByText(/CONTENT NEEDED/)).toHaveCount(0);
  }
});

test("vCard, health, sitemap and robots respond", async ({ request }) => {
  const vcf = await request.get("/contact.vcf");
  expect(vcf.status()).toBe(200);
  expect(await vcf.text()).toContain("FN:Omar Abdelhadi");
  expect((await request.get("/api/health")).status()).toBe(200);
  expect(await (await request.get("/sitemap.xml")).text()).toContain("/work/pulse");
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
});

test("structured data describes Omar", async ({ page }) => {
  await page.goto("/");
  const json = await page.locator('script[type="application/ld+json"]').first().textContent();
  const data = JSON.parse(json ?? "{}");
  expect(data["@type"]).toBe("Person");
  expect(data.alternateName).toContain("Omar");
});

for (const path of pages) {
  for (const theme of ["dark", "light"] as const) {
    test(`axe: no WCAG A/AA violations on ${path} (${theme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const summary = results.violations.map(
        (v) =>
          `${v.id}: ${v.nodes
            .slice(0, 3)
            .map((n) => n.target.join(" "))
            .join(" | ")}`,
      );
      expect(summary).toEqual([]);
    });
  }
}
