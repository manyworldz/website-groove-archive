import { expect, test } from '@playwright/test';

test('the record bin combines all three filters and recovers from no matches', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Filters' }).click();
  const genre = page.getByLabel('Filter by genre');
  await genre.selectOption('House');
  await expect(page.getByRole('status').filter({ hasText: '4 sets' })).toBeVisible();
  await page.getByRole('radio', { name: 'Steady' }).check();
  await page.getByRole('radio', { name: 'Bright' }).check();
  await expect(page.getByRole('heading', { name: 'Sunrise Selector with Batu' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Shuffle' })).toBeDisabled();

  await page.getByRole('radio', { name: 'Neutral' }).check();
  await expect(page.getByText('Try another mood, intensity or genre.')).toBeVisible();
  await page.getByRole('button', { name: 'Reset filters' }).click();
  await expect(genre).toHaveValue('All');
  await expect(page.getByRole('radio', { checked: true, name: 'All' })).toHaveCount(2);
  await expect(page.getByRole('button', { name: 'Shuffle' })).toBeEnabled();
});

test('arrow keys change the focused scale without flipping the deck', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Filters' }).click();
  const intensity = page.getByRole('group', { name: 'Intensity' });
  await intensity.getByRole('radio', { name: 'All' }).press('ArrowRight');
  await expect(intensity.getByRole('radio', { name: 'Laid-back' })).toBeChecked();
  await expect(page.getByRole('heading', { name: 'Canal Morning with Octo Octa' })).toBeVisible();
});

test('mobile list search works alongside filters and keeps the query after reset', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/list?q=batu');
  await page.getByLabel('Filter by genre').selectOption('House');
  await page.getByRole('radio', { name: 'Steady' }).check();
  await page.getByRole('radio', { name: 'Bright' }).check();
  const result = page.getByRole('article').filter({ hasText: 'Sunrise Selector' });
  await expect(result).toBeVisible();
  await expect(result).toContainText('Steady · Bright');
  await expect(result).toContainText('uk garage & breaks');
  await expect(result).toContainText('house');
  await page.getByRole('radio', { name: 'Dark' }).check();
  await expect(page.getByText(/No sets match/)).toBeVisible();
  await page.getByRole('button', { name: 'Reset filters' }).click();
  await expect(page.getByLabel('Search sets')).toHaveValue('batu');
  await expect(result).toBeVisible();
  expect(errors).toEqual([]);
});
