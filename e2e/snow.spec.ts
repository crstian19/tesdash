import { expect, test } from '@playwright/test';

test.describe('Christmas snow', () => {
	test('snows in season and remembers when it is turned off', async ({ page }) => {
		await page.clock.setFixedTime(new Date(2026, 11, 25, 12));
		await page.goto('/');

		const button = page.locator('#snow-btn');
		const snow = page.locator('.snow');
		await expect(button).toHaveAttribute('aria-pressed', 'true');
		await expect(snow).toBeVisible();
		await expect(page.locator('.logo-img')).toHaveAttribute('src', '/logos/tesdash-snow.webp');

		await button.click();
		await expect(snow).toBeHidden();

		await page.reload();
		await expect(button).toHaveAttribute('aria-pressed', 'false');
		await expect(snow).toBeHidden();

		await button.click();
		await expect(snow).toBeVisible();
	});

	test('is gone outside the season', async ({ page }) => {
		await page.clock.setFixedTime(new Date(2027, 0, 7, 12));
		await page.goto('/');
		await expect(page.locator('#lang-btn')).toBeVisible();
		await expect(page.locator('#snow-btn')).toBeHidden();
		await expect(page.locator('.logo-img')).toHaveAttribute('src', '/logos/tesdash.webp');
		await expect(page.locator('.snow')).toBeHidden();
	});

	test('turns itself off on slow devices, unless the user insists', async ({ page }) => {
		await page.clock.setFixedTime(new Date(2026, 11, 25, 12));
		await page.addInitScript(() => {
			// Keep the donation modal away: the guard waits while one is open
			localStorage.setItem('tesdash-donate-prompt', String(Date.now()));
			let time = 0;
			window.requestAnimationFrame = (cb) => window.setTimeout(() => cb((time += 100)), 100);
		});
		await page.goto('/');

		const button = page.locator('#snow-btn');
		await expect(button).toHaveAttribute('aria-pressed', 'true');
		await expect(button).toHaveAttribute('aria-pressed', 'false', { timeout: 12_000 });

		await button.click();
		await page.waitForTimeout(7000);
		await expect(button).toHaveAttribute('aria-pressed', 'true');
	});

	test('starts off with reduced motion', async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.clock.setFixedTime(new Date(2026, 11, 25, 12));
		await page.goto('/');
		await expect(page.locator('#snow-btn')).toHaveAttribute('aria-pressed', 'false');
		await expect(page.locator('.snow')).toBeHidden();
	});
});
