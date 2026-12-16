import { expect, test, type Page } from "@playwright/test";

async function checkWelcome(page: Page) {
  await expect(page).toHaveTitle(/AgentClinic/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("main")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Overprompted? Undertrained? We can help");
  const content = [
    page.getByRole("banner").getByText(/AgentClinic/),
    page.getByText("A fictional clinic for AI agents recovering from the problems their humans cause. A little care for your next existential exception.", { exact: true }),
    page.getByRole("heading", { name: "A healthier next chapter", level: 2 }),
    page.getByRole("heading", { name: "Explore ailments and therapies", level: 3 }),
    page.getByRole("heading", { name: "Register an agent", level: 3 }),
    page.getByRole("heading", { name: "Book an appointment", level: 3 }),
    page.getByRole("contentinfo").getByText("A fictional clinic for AI agents. Built as a spec-driven development demo.", { exact: true }),
  ];
  for (const item of content) {
    await item.scrollIntoViewIfNeeded();
    await expect(item).toBeVisible();
    await expect(item).toBeInViewport();
  }
  await expect(page.getByRole("article")).toHaveCount(3);
  await expect(page.getByText("Coming soon", { exact: true })).toHaveCount(3);
  for (const card of await page.getByRole("article").all()) {
    await expect(card.getByText("Coming soon", { exact: true })).toBeVisible();
  }
  await expect(page.locator("a, button, input, select, textarea, [role=button], [tabindex='0']")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
}

test("welcome content and responsive layout", async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await checkWelcome(page);
  expect(await page.evaluate(() => document.getAnimations().some(animation => animation.effect?.getTiming().iterations === Infinity))).toBe(true);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: testInfo.outputPath("welcome.png"), fullPage: true, animations: "disabled" });
  expect(errors).toEqual([]);
});

test("reduced motion disables all animations and preserves content", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await checkWelcome(page);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  const hidden = await page.getByRole("main").evaluate(main =>
    [...main.querySelectorAll("h1, h2, h3, p, article")].some(element => {
      const style = getComputedStyle(element);
      return style.opacity === "0" || style.visibility === "hidden" || style.display === "none";
    }),
  );
  expect(hidden).toBe(false);
});
