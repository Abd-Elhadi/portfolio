import { expect, test } from "@playwright/test";

const widths = [320, 375, 390, 768, 1024, 1440, 1920];
const paths = ["/", "/work/spensepal", "/connect", "/contact", "/about"];

test("mobile navigation opens, navigates and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /open menu/i }).click();
  const dialog = page.getByRole("dialog", { name: /site menu/i });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("link", { name: /experience/i }).click();
  await expect(page).toHaveURL(/\/experience$/);
  await expect(dialog).toBeHidden();
  await page.getByRole("button", { name: /open menu/i }).click();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("business card page reaches contact actions quickly", async ({ page }) => {
  await page.goto("/connect");
  await expect(page.getByRole("heading", { level: 1, name: /omar abdelhadi/i })).toBeVisible();
  for (const name of [
    /download résumé/i,
    /connect on linkedin/i,
    /explore projects/i,
    /send an email/i,
    /save contact/i,
    /visit full website/i,
  ]) {
    await expect(page.getByRole("link", { name })).toBeVisible();
  }
  await page.getByRole("link", { name: /visit full website/i }).click();
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/connect");
  const touch = await page.$$eval("nav a", (as) => as.map((a) => a.getBoundingClientRect().height));
  for (const h of touch) expect(h).toBeGreaterThanOrEqual(44);
});

test("diagrams switch to a readable list on small screens", async ({ page }) => {
  await page.goto("/work/spensepal");
  await expect(page.getByRole("list", { name: /service topology, components/i })).toBeVisible();
});

for (const width of widths) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${path} @ ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}
