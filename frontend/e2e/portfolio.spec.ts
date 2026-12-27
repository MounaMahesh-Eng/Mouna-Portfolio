import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("homepage sections, project filter, and case study work", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
  await expect(page.getByRole("heading", { name: /Mouna Mahesh/i })).toBeVisible();
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Ideas, made tangible." })).toBeVisible();
  await page.getByRole("button", { name: "AI/ML" }).click();
  await expect(page.getByRole("heading", { name: "Gesture-based smart home" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "BMW website clone" })).toHaveCount(0);
  await page.getByRole("link", { name: "View case study" }).click();
  await expect(page.getByRole("heading", { name: /Gesture-based smart home/ })).toBeVisible();
});

test("homepage passes axe accessibility checks", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("portrait and résumé remain accessible on desktop and mobile", async ({ page, request }) => {
  await page.goto("/");
  const portrait = page.getByRole("img", { name: "Portrait of Mouna Mahesh" });
  await expect(portrait).toBeVisible();
  expect(await portrait.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  const desktopSize = await portrait.boundingBox();
  expect(desktopSize?.width).toBeGreaterThan(200);

  const preview = page.getByRole("link", { name: "Preview résumé" });
  await expect(preview).toHaveAttribute("href", "/documents/mouna-resume.pdf");
  await expect(preview).toHaveAttribute("target", "_blank");
  await expect(page.getByRole("link", { name: "Download résumé" })).toHaveAttribute("download", "");
  const pdf = await request.get("/documents/mouna-resume.pdf");
  expect(pdf.ok()).toBeTruthy();
  expect(pdf.headers()["content-type"]).toContain("application/pdf");

  await page.setViewportSize({ width: 375, height: 812 });
  await expect(portrait).toBeVisible();
  const mobileSize = await portrait.boundingBox();
  expect(mobileSize?.width).toBeGreaterThan(180);
  expect((mobileSize?.x ?? 0) + (mobileSize?.width ?? 0)).toBeLessThanOrEqual(375);
});

test("only the portrait tilts and spins while its frame stays still", async ({ page, request }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const portrait = page.getByRole("button", { name: "Spin portrait of Mouna Mahesh" });
  const stage = portrait.locator(".portrait-stage");
  await expect(stage).toHaveCSS("transform", "none");
  expect((await request.get("/images/mouna-portrait-mask.png")).ok()).toBeTruthy();
  const box = (await portrait.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.3);
  await expect.poll(() => portrait.evaluate((element) => element.style.getPropertyValue("--portrait-y"))).not.toBe("");
  await expect(stage).toHaveCSS("transform", "none");
  await page.mouse.move(0, 0);
  await expect.poll(() => portrait.evaluate((element) => element.style.getPropertyValue("--portrait-y"))).toBe("");

  const keyframes = await portrait.evaluate((button) => {
    (button as HTMLButtonElement).click();
    const animation = button.querySelector(".portrait-rotator")!.getAnimations()[0];
    return (animation.effect as KeyframeEffect).getKeyframes().map((frame) => frame.transform);
  });
  expect(keyframes).toEqual(["rotateY(0deg)", "rotateY(360deg)"]);
  expect(await stage.evaluate((element) => element.getAnimations().length)).toBe(0);
  await portrait.focus();
  await page.keyboard.press("Enter");
  await expect.poll(() => portrait.locator(".portrait-rotator").evaluate((element) => element.getAnimations().length)).toBe(1);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => portrait.locator(".portrait-rotator").evaluate((element) => element.getAnimations().length)).toBe(0);
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.3);
  await portrait.click();
  expect(await portrait.evaluate((element) => element.style.getPropertyValue("--portrait-y"))).toBe("");
  expect(await portrait.locator(".portrait-rotator").evaluate((element) => element.getAnimations().length)).toBe(0);
});

test("portrait spins on touch", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto("/");
  const portrait = page.getByRole("button", { name: "Spin portrait of Mouna Mahesh" });
  await portrait.tap();
  await expect.poll(() => portrait.locator(".portrait-rotator").evaluate((element) => element.getAnimations().length)).toBe(1);
  await context.close();
});

test("light-mode cover shows Mouna's portrait, details, and working links", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("mouna-theme", "light"));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /MOUNA MAHESH/i })).toBeVisible();
  await expect(page.getByRole("img", { name: "Portrait of Mouna Mahesh" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Preview résumé" })).toHaveAttribute("href", "/documents/mouna-resume.pdf");
  await expect(page.getByRole("link", { name: /Explore my projects/ })).toHaveAttribute("href", "#projects");
  const accessibility = await new AxeBuilder({ page }).analyze();
  expect(accessibility.violations).toEqual([]);

  await page.setViewportSize({ width: 375, height: 812 });
  await expect(page.getByRole("img", { name: "Portrait of Mouna Mahesh" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Preview résumé" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("dark-mode cover uses the editorial layout on desktop and mobile", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("mouna-theme", "dark"));
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".editorial-hero")).toBeVisible();
  await expect(page.getByRole("heading", { name: /MOUNA MAHESH/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Explore my projects/ })).toHaveAttribute("href", "#projects");
  await expect(page.getByRole("link", { name: "Preview résumé" })).toHaveAttribute("href", "/documents/mouna-resume.pdf");
  await page.setViewportSize({ width: 375, height: 812 });
  await expect(page.getByRole("img", { name: "Portrait of Mouna Mahesh" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("brochure sections fit phone screens in both themes", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  for (const theme of ["dark", "light"] as const) {
    await page.evaluate((value) => { document.documentElement.dataset.theme = value; }, theme);
    for (const id of ["about", "education", "skills", "projects", "ai-lab", "research"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    const disc = (await page.locator(".about-disc").boundingBox())!;
    expect(Math.abs(disc.width - disc.height)).toBeLessThan(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  }
});

test("navigation is spacious on desktop and usable at tablet width in both themes", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => localStorage.setItem("mouna-theme", "dark"));
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const home = nav.getByRole("link", { name: "Home", exact: true });
  const contact = nav.getByRole("link", { name: "Contact", exact: true });
  await expect(home).toBeVisible();
  await expect(contact).toBeVisible();
  expect((await contact.boundingBox())!.x - (await home.boundingBox())!.x).toBeGreaterThan(450);
  await nav.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(contact).toBeVisible();

  await page.setViewportSize({ width: 1024, height: 768 });
  await nav.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(contact).toBeVisible();
  await contact.click();
  await expect(nav.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1024);
});

test("natural-language keyword search and honest assistant state", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("textbox", { name: "Search projects in natural language" }).fill("projects related to accessibility");
  await page.getByRole("button", { name: "Search projects" }).click();
  await expect(page.getByText(/matching project/)).toBeVisible();
  await expect(page.getByText(/keyword matches/)).toBeVisible();
  await page.getByRole("button", { name: "Ask Mouna AI" }).click();
  await page.getByRole("textbox", { name: "Ask a question" }).fill("What does Mouna study?");
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.getByText("The assistant model is not configured yet.")).toBeVisible();
});

test("mobile navigation and theme control remain usable", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.getByRole("link", { name: "AI Lab" }).click();
  await expect(page.getByRole("heading", { name: "Experiments in intelligence." })).toBeVisible();
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("contact form reports unavailable delivery instead of success", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByLabel("Name").fill("Visitor");
  await page.getByLabel("Email").fill("visitor@example.com");
  await page.getByLabel("Subject").fill("Hello");
  await page.getByLabel("Message").fill("This message is long enough to send.");
  await page.getByRole("button", { name: "Send message ↗" }).click();
  await expect(page.getByRole("status")).toContainText("Contact delivery is not configured yet");
});
