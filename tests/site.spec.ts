import { expect, test } from "@playwright/test";
import type { AxeResults } from "axe-core";

declare global {
  interface Window {
    axe: typeof import("axe-core");
  }
}

test.beforeEach(async ({ page }) => {
  // No test should send a message to the site owner.
  await page.route("https://formspree.io/**", (route) => route.abort());
});

test("the layout fits narrow phones, tablets and large displays", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 375, 390, 740, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    expect(await page.locator(".nav-toggle").isVisible()).toBe(width <= 960);
  }
});

test("mobile menu closes on Escape and follows section links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  await expect(page.getByRole("button", { name: "Close menu" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page
    .locator("#navigation")
    .getByRole("link", { name: "Research" })
    .click();
  await expect(page).toHaveURL(/#publications$/);
  await expect(toggle).toBeVisible();
  await expect(page.locator("#publications h2")).toBeInViewport();
});

test("every project opens, restores list focus and closes by keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const dialog = page.getByRole("dialog");
  const trigger = page.locator(".work-title button");
  await trigger.click();
  const entries = dialog.locator(".project-list button");
  const titles = await entries.locator("b").allTextContents();
  expect(titles).toHaveLength(13);
  for (const [index, title] of titles.entries()) {
    const entry = entries.nth(index);
    await entry.click();
    await expect(
      dialog.getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
    await expect(dialog.locator(".detail-content p")).not.toBeEmpty();
    if (title === "JARVIS")
      await expect(dialog.getByRole("link")).toHaveCount(0);
    if (title === "Research Scholar Agent")
      await expect(
        dialog.getByRole("link", { name: "Source code" }),
      ).toHaveAttribute(
        "href",
        "https://github.com/711GHOST/Research-Scholar-Agent",
      );
    await dialog.getByRole("button", { name: "All projects" }).click();
    await expect(entry).toBeFocused();
  }
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("featured previews, live demo, résumé, and section anchors resolve", async ({
  page,
}) => {
  await page.goto("/");
  for (const img of await page.locator(".project img").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        img.evaluate((node) => (node as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  await page
    .getByRole("button", { name: "View MoodWave Music Matcher" })
    .click();
  await expect(page.getByRole("link", { name: "Live demo" })).toHaveAttribute(
    "href",
    /moodwave-iota/,
  );
  await page.getByRole("button", { name: "Close projects" }).click();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download CV" }).click();
  const download = await downloadPromise;
  expect(await download.failure()).toBeNull();
  expect(download.suggestedFilename()).toContain("Resume.pdf");
  expect(
    await page
      .locator('a[href^="#"]')
      .evaluateAll((anchors) =>
        anchors.every(
          (link) =>
            !!document.getElementById(link.getAttribute("href")!.slice(1)),
        ),
      ),
  ).toBe(true);
});

test("contact validates fields and retains the draft when delivery fails", async ({
  page,
}) => {
  let requests = 0;
  await page.route("https://formspree.io/**", async (route) => {
    requests++;
    expect(route.request().postDataJSON().name).toBe("Portfolio QA");
    await route.fulfill({ status: requests === 1 ? 422 : 200, json: {} });
  });
  await page.goto("/");
  const form = page.locator("#contact form");
  await form.locator("button").click();
  await expect(form.getByLabel("Name")).toBeFocused();
  await form.getByLabel("Name").fill("Portfolio QA");
  await form.getByLabel("Email").fill("qa@example.com");
  await form.getByLabel("Message").fill("  ");
  await form.locator("button").click();
  expect(requests).toBe(0);
  await form.getByLabel("Message").fill("Local form test");
  await form.locator("button").click();
  await expect(form.getByRole("status")).toContainText("confirm delivery");
  await expect(form.getByLabel("Message")).toHaveValue("Local form test");
  await form.locator("button").click();
  await expect(form.getByRole("status")).toContainText(
    "Thanks for reaching out",
  );
  await expect(form.getByLabel("Name")).toHaveValue("");
  expect(requests).toBe(2);
});

test("reduced motion shows static scenes and avoids the geometry download", async ({
  page,
}) => {
  const urls: string[] = [];
  page.on("request", (req) => urls.push(req.url()));
  await page.goto("/");
  await page.getByRole("button", { name: "Next artwork" }).click();
  await expect(page.locator(".artwork img")).toHaveAttribute(
    "src",
    "/art/1.webp",
  );
  await expect(
    page.getByRole("button", { name: "Pause animation" }),
  ).toHaveCount(0);
  expect(urls.some((url) => url.endsWith(".bin"))).toBe(false);
});

test("no WebGL still gives visitors the whole gallery", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() =>
    Reflect.deleteProperty(window, "WebGL2RenderingContext"),
  );
  await page.goto("/");
  await page.getByRole("button", { name: "Previous artwork" }).click();
  await expect(page.locator(".artwork img")).toHaveAttribute(
    "src",
    "/art/2.webp",
  );
  await expect(page.locator(".artwork img")).toBeVisible();
});

test("Three.js renders each sculpture, pauses and switches to the poster", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByRole("button", { name: "Pause animation" }).click();
  const canvas = page.locator("canvas");
  const initial = await canvas.screenshot();
  expect(initial.length).toBeGreaterThan(10000);
  await page.getByRole("button", { name: "Next artwork" }).click();
  await expect(page.locator("figcaption")).toContainText("Trefoil knot");
  await expect
    .poll(async () => (await canvas.screenshot()).equals(initial))
    .toBe(false);
  await page.getByRole("button", { name: "Next artwork" }).click();
  await expect(page.locator("figcaption")).toContainText("Wave field");
  await page.getByRole("button", { name: "Play animation" }).click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".artwork img")).toHaveAttribute(
    "src",
    "/art/2.webp",
  );
  expect(errors).toEqual([]);
});

test("accessibility checks on the page and project dialog", async ({
  page,
}) => {
  await page.goto("/");
  await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  const check = async () => {
    const results: AxeResults = await page.evaluate(() => window.axe.run());
    expect(
      results.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    ).toEqual([]);
  };
  await check();
  await page.locator(".work-title button").click();
  await check();
});
