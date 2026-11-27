import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { processBlocks } from '../../src/process-blocks.js';

test('all six stages expose three blocks with complete details', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/#/ai-native');
  for (const [stageIndex, blocks] of Object.values(processBlocks).entries()) {
    await page.locator('[data-action="stage"][role="tab"]').nth(stageIndex).click();
    const tabs = page.locator('[data-action="process-block"]');
    await expect(tabs).toHaveCount(3);
    for (const [i, block] of blocks.entries()) {
      await tabs.nth(i).click();
      await expect(tabs.nth(i)).toBeFocused();
      await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true');
      await expect(page.locator('#process-block-detail h4')).toHaveText(block.title);
      if (stageIndex === 0) await expect(page.locator('.plan-story')).toHaveAttribute('data-plan-step', block.id);
      for (const key of ['who', 'ai', 'human', 'output', 'readiness', ...(stageIndex === 0 ? [] : ['example'])]) {
        await expect(page.locator('#process-block-detail')).toContainText(block[key]);
      }
    }
  }
  expect(errors).toEqual([]);
});

test('block keyboard navigation and stage reset work', async ({ page }) => {
  await page.goto('/#/ai-native');
  const tabs = page.locator('[data-action="process-block"]');
  await tabs.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toBeFocused();
  await expect(page.locator('#process-block-detail h4')).toHaveText('Doprecyzuj potrzebę');
  await page.keyboard.press('ArrowDown');
  await expect(tabs.last()).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(tabs.nth(1)).toBeFocused();
  await page.keyboard.press('End');
  await expect(tabs.last()).toBeFocused();
  await page.keyboard.press('Home');
  await expect(tabs.first()).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.last()).toBeFocused();
  await page.getByRole('tab', { name: /02 Design/ }).click();
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#process-block-detail h4')).toHaveText('Poznaj możliwości');
});

for (const width of [375, 768, 1440]) {
  test(`blocks fit viewport ${width} and meet automated accessibility checks`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/#/ai-native');
    for (let i = 0; i < 6; i++) {
      await page.locator('[data-action="stage"][role="tab"]').nth(i).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(result.violations).toEqual([]);
    await page.locator('.stage-detail').screenshot({ path: `test-results/process-blocks-${width}.png` });
  });
}
