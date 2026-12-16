import { test, expect } from '@playwright/test';

for (const width of [375, 1280]) {
  test('player keeps position and pause state at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.route('https://www.youtube.com/iframe_api', route => route.fulfill({
      contentType: 'application/javascript',
      body: `window.YT = { Player: class {
        constructor(el, { events }) {
          this.events = events;
          this.position = 3700;
          setTimeout(events.onReady, 0);
        }
        getDuration() { return 5400; }
        getCurrentTime() { return this.position; }
        playVideo() { setTimeout(() => this.events.onStateChange({data: 1}), 0); }
        pauseVideo() { setTimeout(() => this.events.onStateChange({data: 2}), 0); }
        seekTo(s) { this.position = s; }
      }};`,
    }));
    await page.goto('/');
    // The server-rendered controls are visible before React attaches the handlers.
    await page.waitForFunction(() => document.documentElement.style.getPropertyValue('--tga-header-height') !== '');
    await page.getByRole('button', {name:'Mood and drive'}).click();
    await page.getByRole('button', {name:'Bright, Steady'}).click();
    await page.locator('.play-set').click();
    const dialog = page.getByRole('dialog', {name:'Player'});
    const seek = page.getByRole('slider', {name:'Seek'});
    await expect(seek).toHaveAttribute('aria-valuetext', '1:01:40 of 1:30:00');
    await expect(dialog.locator('.player-media')).toBeVisible();
    expect((await dialog.locator('.player-media').boundingBox())?.height).toBeGreaterThanOrEqual(200);
    await dialog.getByRole('button', {name:'Pause'}).click();
    await seek.press('ArrowRight');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(seek).toHaveValue('3701');
    await page.getByRole('button', {name:'Open player'}).click();
    await expect(dialog.getByRole('button', {name:'Play',exact:true})).toBeVisible();
    await expect(seek).toHaveValue('3701');
    await dialog.getByRole('button', {name:'Minimize'}).click();
    await expect(dialog).toBeHidden();
  });
}
