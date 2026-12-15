import { test, expect } from '@playwright/test';

test('primary routes render their key UI', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('region', { name: 'Record Bin' })).toBeVisible();

  await page.goto('/cabra');
  await expect(page.getByTestId('cabra-primary-value')).toBeVisible();

  await page.goto('/crate');
  await expect(page.getByText('This page could not be found.')).toBeVisible();

  await page.goto('/list');
  await expect(page.getByPlaceholder('Type to filter')).toBeVisible();

  await page.goto('/artists');
  await expect(page.getByRole('link', { name: 'Demi Riquisimo' })).toBeVisible();

  await page.goto('/heatmaps');
  await expect(page.getByText('Make your own')).toBeVisible();

  await page.goto('/suggest');
  await expect(page.getByRole('heading', { name: 'Suggest a set' })).toBeVisible();
});

test('header navigation updates active route state', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'List' }).click();
  await expect(page).toHaveURL(/\/list$/);
  await expect(page.getByRole('link', { name: 'List' })).toHaveAttribute('aria-current', 'page');

  await page.getByRole('link', { name: 'Artists' }).click();
  await expect(page).toHaveURL(/\/artists$/);
  await expect(page.getByRole('link', { name: 'Artists' })).toHaveAttribute('aria-current', 'page');

  await page.getByRole('link', { name: 'Heatmaps' }).click();
  await expect(page).toHaveURL(/\/heatmaps$/);
  await expect(page.getByRole('link', { name: 'Heatmaps' })).toHaveAttribute('aria-current', 'page');

  await page.getByRole('link', { name: 'Suggest' }).first().click();
  await expect(page).toHaveURL(/\/suggest$/);
});

test('list query param stays in sync with the filter input', async ({ page }) => {
  await page.goto('/list?q=house');

  const filterInput = page.getByPlaceholder('Type to filter');
  await expect(filterInput).toHaveValue('house');

  await page.goto('/list?q=techno');
  await expect(filterInput).toHaveValue('techno');
});

for (const width of [1280, 390]) {
  test('navigation stays visible and both home links restore Vantage at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 840 });
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    const home = nav.getByRole('link', { name: 'Vantage' });
    const label = await page.locator('.deck-screen dt').first().evaluate(el => getComputedStyle(el).color);
    const wordmark = page.getByRole('link', { name: 'The Groove Archive' });
    await expect(wordmark).toHaveCSS('color', 'rgb(255, 246, 233)');
    await expect(wordmark).toBeInViewport({ ratio: 1 });
    await expect(nav.getByRole('link', { name: 'Artists' })).toHaveCSS('color', label);
    await expect(home).toHaveCSS('color', 'rgb(120, 250, 221)');
    await expect(nav.locator('img.nav-symbol')).toHaveCount(4);
    await expect.poll(() => nav.locator('img.nav-symbol').evaluateAll(icons =>
      icons.every(icon => icon instanceof HTMLImageElement && icon.naturalWidth > 0)
    )).toBe(true);
    await page.getByRole('link', { name: 'The Groove Archive' }).focus();
    await page.keyboard.press('Tab');
    await expect(home).toBeFocused();
    await expect(home).toHaveCSS('outline-style', 'solid');
    const title = page.getByRole('heading', { level: 1 });
    const initial = await title.innerText();
    await page.getByRole('button', { name: 'Shuffle' }).click();
    await expect(title).not.toHaveText(initial);
    const selected = await title.innerText();
    for (const name of ['List', 'Artists', 'Heatmaps']) {
      const link = nav.getByRole('link', { name });
      await link.click();
      await expect(link).toHaveAttribute('aria-current', 'page');
      await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
      await expect(link.locator('.nav-symbol')).toHaveCSS('filter', /drop-shadow/);
      await expect(nav).toHaveCSS('position', 'fixed');
      await expect(home).toBeInViewport();
      const bounds = await nav.boundingBox();
      if (width < 900) expect(bounds!.y + bounds!.height).toBeCloseTo(840, 0);
      else expect(bounds!.width).toBeLessThan(120);
    }
    await page.getByRole('link', { name: 'The Groove Archive' }).click();
    await expect(title).toHaveText(selected);
    await page.getByRole('link', { name: /Suggest/ }).click();
    await expect(page).toHaveURL(/\/suggest$/);
    await home.click();
    await expect(home).toHaveAttribute('aria-current', 'page');
    await expect(title).toHaveText(selected);
    await expect(page.getByRole('heading', { name: 'Explore' })).toBeVisible();
  });
}

test('phone console clears the icon dock on arrival', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 659 });
  await page.goto('/');
  const dock = page.getByRole('navigation', { name: 'Main' });
  await expect(dock.getByRole('link', { name: 'Vantage' })).toHaveAttribute('aria-current', 'page');
  await expect(dock).toHaveCSS('height', '56px');
  await page.waitForFunction(() => document.documentElement.style.getPropertyValue('--tga-header-height') !== '');
  for (const height of [659, 700, 852]) {
    await page.setViewportSize({ width: 393, height });
    const deck = await page.locator('.flight-deck').boundingBox();
    const bar = await dock.boundingBox();
    const gap = bar!.y - deck!.y - deck!.height;
    expect(gap).toBeGreaterThanOrEqual(12);
    expect(gap).toBeLessThanOrEqual(18);
  }
});
