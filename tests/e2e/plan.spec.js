import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const selectStep = (page, index) => page.locator('[data-action="process-block"]').nth(index).click();

test('Plan reveals only the selected part of the example, with PO/SM guidance at each step', async ({ page }) => {
  await page.goto('/#/ai-native');
  await expect(page.locator('.plan-story')).toHaveAttribute('data-plan-step', 'context');
  await expect(page.locator('.plan-conversation')).toContainText('Opinie czytelników trzeba dopiero zebrać');
  await expect(page.locator('#markdown-title, .plan-paper')).toHaveCount(0);
  const poContext = await page.locator('.plan-role-summary dd').first().textContent();
  await selectStep(page, 1);
  await expect(page.locator('.plan-story')).toHaveAttribute('data-plan-step', 'need');
  await expect(page.locator('.plan-contrast')).toContainText('Pierwszy pomysł: funkcja');
  await expect(page.locator('.plan-conversation')).toContainText('Autor doprecyzowuje');
  await expect(page.locator('#markdown-title, .plan-paper')).toHaveCount(0);
  await expect(page.locator('.plan-role-summary dd').first()).not.toHaveText(poContext);
  await selectStep(page, 2);
  await expect(page.locator('.plan-story')).toHaveAttribute('data-plan-step', 'intent');
  await expect(page.getByRole('heading', { name: 'Markdown to zwykły tekst. Nie kod.' })).toBeVisible();
  await expect(page.locator('.plan-handoff li')).toHaveCount(4);
  await expect(page.locator('.plan-handoff')).toContainText('odrzuca');
  await expect(page.locator('.plan-handoff')).toContainText('konkretnej wersji');
  await expect(page.locator('.plan-conversation')).toHaveCount(0);
  await page.getByRole('button', { name: 'Spróbuj ułożyć własny intent.md' }).click();
  await expect(page.locator('#workshop-dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  for (let i = 0; i < 3; i++) {
    await selectStep(page, i);
    await expect(page.locator('.plan-role-summary dt')).toHaveText(['Ty jako Product Owner', 'Ty jako SM / Delivery Lead']);
    await expect(page.locator('.plan-step-example')).toBeVisible();
    await expect(page.locator('.plan-attribution')).toContainText('autorską adaptacją');
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(result.violations).toEqual([]);
  }
});

test('optional role explanations work by keyboard and follow the selected step', async ({ page }) => {
  await page.goto('/#/ai-native');
  await expect(page.getByRole('group', { name: 'Twoja perspektywa' })).toHaveCount(0);
  for (let step = 0; step < 3; step++) {
    await selectStep(page, step);
    await page.locator('.plan-team-details > summary').click();
    for (const id of ['sm', 'dev', 'stakeholder', 'po']) {
      const person = page.locator(`[data-action="plan-role"][data-value="${id}"]`);
      await person.focus();
      await page.keyboard.press('Enter');
      await expect(person).toHaveAttribute('aria-pressed', 'true');
      await expect(person).toBeFocused();
      await expect(page.locator('#plan-role-description')).not.toBeEmpty();
    }
  }
});

for (const width of [375, 768, 1440]) {
  test(`all Plan examples fit viewport ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/#/ai-native');
    for (let i = 0; i < 3; i++) {
      await selectStep(page, i);
      await expect(page.locator('.plan-story')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await page.locator('.plan-team-details > summary').click();
    await page.locator('.plan-team').screenshot({ path: `test-results/plan-team-${width}.png` });
  });
}
