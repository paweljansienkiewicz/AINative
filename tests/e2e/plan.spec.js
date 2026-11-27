import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('Plan explains the workflow and all four team perspectives', async ({ page }) => {
  await page.goto('/#/ai-native');
  await expect(page.getByRole('heading', { name: 'Markdown to zwykły tekst. Nie kod.' })).toBeVisible();
  await expect(page.getByRole('group', { name: 'Twoja perspektywa' })).toHaveCount(0);
  for (const id of ['sm', 'dev', 'stakeholder', 'po']) {
    const person = page.locator(`[data-action="plan-role"][data-value="${id}"]`);
    await person.focus();
    await page.keyboard.press('Enter');
    await expect(person).toHaveAttribute('aria-pressed', 'true');
    await expect(person).toBeFocused();
    await expect(page.locator('#plan-role-description')).not.toBeEmpty();
  }
  await page.getByRole('button', { name: 'Spróbuj ułożyć własny intent.md' }).click();
  await expect(page.locator('#workshop-dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('tab', { name: /02 Design/ }).click();
  await expect(page.getByRole('heading', { name: 'Co dokładnie ma robić produkt?' })).toBeVisible();
  await page.getByRole('tab', { name: /01 Plan/ }).click();
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(result.violations).toEqual([]);
});

test('Markdown follows the conversation and introduces the intent document', async ({ page }) => {
  await page.goto('/#/ai-native');
  await expect(page.locator('.plan-writing-transition')).toContainText('Wynik tej rozmowy nie powinien zostać tylko w historii czatu');
  const correctOrder = await page.locator('.plan-story').evaluate(story => {
    const conversation = story.querySelector('.plan-conversation');
    const transition = story.querySelector('.plan-writing-transition');
    const markdown = story.querySelector('.plan-markdown');
    const document = [...story.querySelectorAll('h4')].find(h => h.textContent === 'Tak mógłby wyglądać intent.md tej strony.');
    const before = (a, b) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    return before(conversation, transition) && before(transition, markdown) && before(markdown, document);
  });
  expect(correctOrder).toBe(true);
  await expect(page.locator('.plan-markdown')).toHaveCount(1);
});

for (const width of [375, 768, 1440]) {
  test(`Plan fits viewport ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/#/ai-native');
    await expect(page.locator('.plan-story')).toBeVisible();
    const introWidth = await page.locator('.team-section-intro').evaluate(el => ({ intro: el.getBoundingClientRect().width, section: el.closest('.plan-team').getBoundingClientRect().width }));
    expect(Math.abs(introWidth.intro - introWidth.section)).toBeLessThan(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator('.plan-team').screenshot({ path: `test-results/plan-team-${width}.png` });
  });
}
