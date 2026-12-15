import { test, expect } from '@playwright/test';

test('Vantage keeps the hero focused on playback and discovery', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/\S+/);
  const buttons = page.locator('.deck-buttons > button');
  await expect(buttons).toHaveText(['Play', 'Shuffle', 'Mix']);
  await expect(page.locator('.deck-screen dt')).toHaveText(['Mood', 'Drive']);
  const wordmark = page.getByRole('link', { name: 'The Groove Archive' });
  await expect(wordmark).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(wordmark.locator('img')).toBeVisible();
  await expect.poll(() => wordmark.locator('img').evaluate(img => img instanceof HTMLImageElement && img.naturalWidth > 0)).toBe(true);
  await expect(buttons.first()).toHaveCSS('background-image', /radial-gradient/);
  await expect(buttons.first()).toHaveCSS('color', 'rgb(114, 255, 229)');
  await expect(page.getByRole('link', { name: 'Artists', exact: true })).toHaveCSS('color', 'rgb(155, 196, 188)');
  await expect(page.getByRole('heading', { name: 'Explore' })).toBeVisible();
  await expect(page.getByLabel('Filter by genre')).toBeHidden();
  await page.getByRole('button', { name: 'Filters' }).click();
  await expect(page.getByLabel('Filter by genre')).toHaveValue('All');
});

test('mood changes the object while drive controls the waveform', async ({ page }) => {
  await page.goto('/');
  let waveform;
  for (const [mood, object] of [['Bright', 'sun'], ['Neutral', 'planet'], ['Dark', 'black-hole']]) {
    await page.getByRole('button', { name: 'Mood and drive' }).click();
    await page.getByRole('button', { name: mood + ', Driving' }).click();
    await expect(page.locator('.scan-' + object)).toBeVisible();
    const trace = await page.locator('.scan-trace').getAttribute('d');
    if (waveform) expect(trace).toBe(waveform);
    waveform = trace;
  }
  await page.getByRole('button', { name: 'Mood and drive' }).click();
  await page.getByRole('button', { name: 'Dark, Steady' }).click();
  await expect(page.locator('.scan-black-hole')).toBeVisible();
  await expect(page.locator('.scan-trace')).not.toHaveAttribute('d', waveform!);
});

test('only the waveform sweeps and reduced motion keeps a static trace', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('.scan-sun, .scan-planet, .scan-black-hole')).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.scan-sweep')).toHaveCSS('animation-name', 'ecg-sweep');
  await expect(page.locator('.scan-trace')).toBeHidden();
  await expect(page.locator('.scan-pulse path')).toHaveAttribute('d', (await page.locator('.scan-trace').getAttribute('d'))!);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.scan-pulse')).toBeHidden();
  await expect(page.locator('.scan-trace')).toBeVisible();
});

test('filters the homepage deck by genre', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Filters' }).click();
  const filter = page.getByLabel('Filter by genre');
  await filter.selectOption('House');
  await expect(filter).toHaveValue('House');

  const activeCardTitle = page.getByRole('heading', { level: 1 }).first();
  const initialTitle = (await activeCardTitle.textContent())?.trim() ?? '';

  await page.getByRole('button', { name: 'Shuffle' }).click();
  await expect(activeCardTitle).not.toHaveText(initialTitle);
});

test('mobile sleeve selection, swiping and keyboard controls stay in sync', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 840 });
  await page.goto('/');
  const title = page.getByRole('heading', { level: 1 }).first();
  const sleeves = page.locator('.shelf-prints button');
  const order = await sleeves.allTextContents();
  const next = sleeves.first();
  const artist = await next.locator('.print-name').innerText();
  await next.click();
  await expect(title).toHaveText(artist);
  await expect(next).toHaveAttribute('aria-current', 'true');
  expect(await sleeves.allTextContents()).toEqual(order);
  const orbit = page.locator('.orbit');
  await orbit.dispatchEvent('touchstart', { touches: [{ identifier: 1, clientX: 270 }] });
  await orbit.dispatchEvent('touchend', { changedTouches: [{ identifier: 1, clientX: 75 }] });
  await expect(title).not.toHaveText(artist);
  await page.keyboard.press('ArrowLeft');
  await expect(title).toHaveText(artist);
});

test('deck icons stay in place when pressed', async ({ page }) => {
  await page.goto('/');
  const buttons = page.locator('.deck-buttons > button');
  await expect(buttons).toHaveCount(3);
  for (const button of await buttons.all()) {
    const icon = button.locator('svg');
    await expect(icon).toBeVisible();
    const before = await icon.boundingBox();
    await button.hover();
    await page.mouse.down();
    expect(await icon.boundingBox()).toEqual(before);
    await page.mouse.move(0, 0);
    await page.mouse.up();
  }
});

test('the mixer prioritises the chosen paper across routes and All restores the deck', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/');
  const title = page.getByRole('heading', { level: 1 });
  const first = await title.innerText();
  const open = page.getByRole('button', { name: 'Mood and drive' });
  await open.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.locator('.mix-grid button')).toHaveCount(9);
  await dialog.getByRole('button', { name: 'Bright, Steady' }).click();
  await expect(open.locator('.mix-dot')).toHaveCSS('background-color', 'rgb(120, 250, 221)');
  await expect(dialog).toBeHidden();
  await expect(title).toHaveText('Batu');
  await expect(page.locator('.deck-screen dd')).toHaveText(['Bright', 'Steady']);
  await page.getByRole('link', {name:'List', exact:true}).click();
  await expect(page.getByRole('article').first()).toContainText('Sunrise Selector');
  await page.getByRole('link', {name:'Vantage'}).click();
  await open.click();
  await expect(dialog.getByRole('button', {name:'Bright, Steady'})).toHaveAttribute('aria-pressed','true');
  await dialog.getByRole('button', {name:'All', exact:true}).click();
  await expect(open.locator('.mix-dot')).toHaveCount(0);
  await expect(title).toHaveText(first);
  await open.click();
  await expect(dialog.getByRole('button', {name:'All', exact:true})).toHaveAttribute('aria-pressed','true');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});
