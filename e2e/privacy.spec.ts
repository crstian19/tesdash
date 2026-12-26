import { expect, test } from '@playwright/test';

test.describe('Privacy', () => {
	test('a default build loads no analytics', async ({ page }) => {
		const requests: string[] = [];
		page.on('request', (r) => requests.push(r.url()));
		for (const path of ['/', '/legal/', '/me/']) {
			await page.goto(path);
			await expect(page.locator('script[data-website-id]')).toHaveCount(0);
		}
		expect(requests.filter((u) => u.includes('umami'))).toEqual([]);
	});

	test('events never carry custom app details or typed URLs', async ({ page, context }) => {
		await context.route(/youtube\.com|secret/, (r) => r.abort());
		await page.addInitScript(() => {
			localStorage.setItem('tesdash-donate-prompt', String(Date.now()));
			const events: unknown[][] = [];
			Object.assign(window, { events, umami: { track: (...args: unknown[]) => events.push(args) } });
		});
		await page.goto('/');

		await page.locator('#btn-add-app').click();
		await page.locator('#app-name').fill('Secret app');
		await page.locator('#app-url').fill('https://secret.local');
		await page.locator('#add-app-form button[type=submit]').click();
		await page.locator('a.card[data-custom-id]').click();
		await page.locator('a.card:not([data-custom-id])').first().click();
		await page.getByPlaceholder(/Enter a URL/i).fill('https://secret.example');
		await page.getByPlaceholder(/Enter a URL/i).press('Enter');

		const events = await page.evaluate(() => (window as unknown as { events: unknown[][] }).events);
		expect(events.map((e) => e[0])).toEqual([
			'modal-open', 'custom-app-add', 'custom-app-open', 'app-open', 'url-launch'
		]);
		expect(JSON.stringify(events)).not.toMatch(/secret/i);
	});
});
