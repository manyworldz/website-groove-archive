import { test, expect } from '@playwright/test';

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

test('renders the record-bin homepage on desktop', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('region', { name: 'Record Bin' })).toBeVisible();
  await expect(page.getByLabel('Filter by genre')).toHaveValue('All');

  const activeCardTitle = page.getByRole('heading', { level: 2 }).first();
  await expect(activeCardTitle).toHaveText(/\S+/);
  const activeTitle = (await activeCardTitle.textContent())?.trim() ?? '';

  await expect(
    page.getByRole('button', {
      name: new RegExp(`^Open ${escapeRegExp(activeTitle)} on `),
    }).first(),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: 'Show next record' })).toBeVisible();
});

test('advances the homepage deck with desktop controls', async ({ page }) => {
  await page.goto('/');
  const activeCardTitle = page.getByRole('heading', { level: 2 }).first();
  const initialTitle = (await activeCardTitle.textContent())?.trim() ?? '';

  await page.getByRole('button', { name: 'Show next record' }).click();
  await expect(activeCardTitle).not.toHaveText(initialTitle);

  const movedTitle = (await activeCardTitle.textContent())?.trim() ?? '';
  expect(movedTitle).not.toBe(initialTitle);

  await page.getByRole('button', { name: 'Show previous record' }).click();
  await expect(activeCardTitle).toHaveText(initialTitle);
});

test('filters the homepage deck by genre', async ({ page }) => {
  await page.goto('/');
  const filter = page.getByLabel('Filter by genre');
  await filter.selectOption('House');
  await expect(filter).toHaveValue('House');

  const activeCardTitle = page.getByRole('heading', { level: 2 }).first();
  const initialTitle = (await activeCardTitle.textContent())?.trim() ?? '';

  await page.getByRole('button', { name: 'Show next record' }).click();
  await expect(activeCardTitle).not.toHaveText(initialTitle);
});

test('mobile sleeve selection, swiping and keyboard controls stay in sync', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 840 });
  await page.goto('/');
  const title = page.getByRole('heading', { level: 2 }).first();
  const next = page.locator('.shelf-prints button').first();
  const artist = await next.locator('.print-name').innerText();
  await next.click();
  await expect(title).toHaveText(artist);
  const orbit = page.locator('.orbit');
  await orbit.dispatchEvent('touchstart', { touches: [{ identifier: 1, clientX: 270 }] });
  await orbit.dispatchEvent('touchend', { changedTouches: [{ identifier: 1, clientX: 75 }] });
  await expect(title).not.toHaveText(artist);
  await page.keyboard.press('ArrowLeft');
  await expect(title).toHaveText(artist);
});
