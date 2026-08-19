import { expect, test } from "@playwright/test";

let consoleErrors: string[] = [];

test.beforeEach(async ({ page }) => {
  consoleErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));
  await page.goto("/");
});

test.afterEach(() => expect(consoleErrors).toEqual([]));

test("home exposes the main narrative without horizontal overflow", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Ideias ganham forma/);
  await expect(page.locator("h1")).toHaveCount(1);
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});

test("visitor can navigate from projects to the published case", async ({ page }, testInfo) => {
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Abrir navegação" }).click();
  }
  await page.getByRole("link", { name: "Projetos", exact: true }).click();
  await expect(page).toHaveURL(/\/projetos$/);
  await page.getByRole("link", { name: /Ver estudo de caso: Aynoria/ }).click();
  await expect(page).toHaveURL(/\/projetos\/aynoria-presenca-digital$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Aynoria — presença digital");
});

test("contact actions provide feedback and a real external link", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contato");
  await page.getByRole("button", { name: "Copiar e-mail" }).click();
  await expect(page.getByRole("status")).toHaveText("E-mail copiado.");
  await expect(page.getByRole("link", { name: /Ver GitHub/ })).toHaveAttribute("href", "https://github.com/guioli-s");
});

test("keyboard users reach the skip link first", async ({ page }) => {
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Ir para o conteúdo" })).toBeFocused();
});

test("unknown routes provide a useful, non-indexable 404", async ({ page }) => {
  const response = await page.goto("/caminho-inexistente");
  expect(response?.status()).toBe(404);
  consoleErrors = [];
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/não leva a uma página/i);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", "/");
});

test("reduced motion keeps content visible and removes parallax", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();

  const motionState = await page.evaluate(() => {
    const reveal = document.querySelector<HTMLElement>(".reveal");
    const plane = document.querySelector<HTMLElement>(".hero__plane");

    return {
      revealOpacity: reveal ? getComputedStyle(reveal).opacity : null,
      planeTransform: plane ? getComputedStyle(plane).transform : null,
    };
  });

  expect(motionState.revealOpacity).toBe("1");
  expect(motionState.planeTransform).toBe("none");
});

test("mobile menu opens, navigates and remains keyboard dismissible", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile-specific interaction");
  await page.getByRole("button", { name: "Abrir navegação" }).click();
  const closeToggle = page.getByRole("button", { name: "Fechar navegação" });
  await expect(closeToggle).toHaveAttribute("aria-expanded", "true");
  await closeToggle.press("Escape");
  const openToggle = page.getByRole("button", { name: "Abrir navegação" });
  await expect(openToggle).toHaveAttribute("aria-expanded", "false");
  await expect(openToggle).toBeFocused();
});
