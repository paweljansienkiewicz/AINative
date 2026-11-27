import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { selectModule } from './navigation.js';

test('home and guide modules meet automated WCAG A/AA checks', async ({ page }) => {
  const check = async () => {
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    const violations = results.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) }));
    expect.soft(violations).toEqual([]);
  };
  await page.goto('/');
  await check();
  await page.goto('/#/ai-native');
  for (const name of ['01 Proces', '02 Artefakty', '03 Backlog', '04 Ćwiczenia']) {
    await selectModule(page, name);
    await check();
  }
  await page.getByRole('button', { name: 'O źródłach i granicach opracowania' }).click();
  await check();
  await page.keyboard.press('Escape');
  await selectModule(page, '02 Artefakty');
  await page.getByRole('button', { name: 'Otwórz warsztat' }).click();
  await check();
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 375, height: 900 });
  await check();
});
