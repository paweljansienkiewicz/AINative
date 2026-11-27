import { test, expect } from '@playwright/test';

for (const width of [375, 768, 1440]) {
  test(`simplified navigation and content at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(244, 245, 237)');
    await expect(page.locator('html')).toHaveCSS('font-family', 'Arial, Helvetica, sans-serif');
    await expect(page.locator('.process-block[aria-selected="true"]')).toHaveCSS('background-color', 'rgb(212, 241, 106)');
    await expect(page.locator('.stage-detail')).toHaveCSS('border-radius', '0px');
    const nav = page.getByRole('navigation', { name: 'Nawigacja główna' });
    await expect(nav.getByRole('link')).toHaveText(['AI-Native SDLC', 'O mnie']);
    await expect(nav.getByRole('button')).toHaveCount(0);
    await expect(nav.getByRole('link', { name: 'AI-Native SDLC' })).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('.brand span, .breadcrumb, .guide-byline, .learning-progress, .completion-bar')).toHaveCount(0);
    await expect(page.getByText('Interaktywny przewodnik', { exact: true })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Odkryj proces' })).toHaveCount(0);
    await expect(page.locator('.process-deeper')).toBeVisible();
    await expect(page.locator('.process-deeper > summary')).toHaveCount(0);
    await expect(page.locator('#plan-example-title')).toHaveText('Zaczynamy od uwagi, nie od listy funkcji.');
    await expect(page.locator('#markdown-title')).toHaveCount(0);
    await expect(page.locator('.guide-colophon')).toContainText('Na podstawie');
    await expect(page.locator('.site-footer')).not.toContainText('Lepsza praca zaczyna się');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `test-results/simplified-layout-${width}.png` });
    await nav.getByRole('link', { name: 'O mnie' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('O mnie');
    await expect(nav.getByRole('link', { name: 'O mnie' })).toHaveAttribute('aria-current', 'page');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await nav.getByRole('link', { name: 'AI-Native SDLC' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI-Native SDLC');
  });
}
