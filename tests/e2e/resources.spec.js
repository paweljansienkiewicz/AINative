import { test, expect } from '@playwright/test';

for (const width of [375, 1440]) {
  test(`contextual documents restore the exact step and reading position at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/#/ai-native');
    const library = page.locator('.resource-library');
    expect(await library.evaluate(el => el.compareDocumentPosition(document.querySelector('#module-panel')) & Node.DOCUMENT_POSITION_PRECEDING)).toBeTruthy();
    await expect(library.locator('summary')).toHaveText('Biblioteka materiałów');
    await expect(page.getByText('Materiały pomocnicze do pozostałych etapów', { exact: true })).toHaveCount(0);
    await expect(page.locator('.context-resources')).toHaveCount(0);
    for (const [stage, block, name, file] of [
      [0, 2, 'Zobacz przykład intent.md', 'intent.md'],
      [1, 2, 'Poznaj spec.md', 'spec.md'],
      [2, 0, 'Poznaj plan.md', 'plan.md'],
    ]) {
      await page.locator('[data-action="stage"][role="tab"]').nth(stage).click();
      await page.locator('[data-action="process-block"]').nth(block).click();
      const link = page.getByRole('button', { name, exact: true });
      await link.scrollIntoViewIfNeeded();
      const before = await page.evaluate(() => scrollY);
      await link.click();
      await expect(page.locator('.document-toolbar')).toContainText(file);
      await expect(page.locator('#module-panel .module-heading h2')).toBeFocused();
      // Exploring a different document must not overwrite the original return destination.
      await page.getByRole('tab', { name: 'SKILL.md', exact: true }).click();
      await page.getByRole('button', { name: /^Wróć:/ }).click();
      await expect(page.locator('[data-action="stage"][role="tab"]').nth(stage)).toHaveAttribute('aria-selected', 'true');
      await expect(page.locator('[data-action="process-block"]').nth(block)).toHaveAttribute('aria-selected', 'true');
      if (stage === 0) await expect(page.locator('.plan-story')).toHaveAttribute('data-plan-step', 'intent');
      await expect(link).toBeFocused();
      expect(Math.abs(await page.evaluate(() => scrollY) - before)).toBeLessThan(2);
    }
  });
}

test('backlog opens at the increment step and returns to it', async ({ page }) => {
  await page.goto('/#/ai-native');
  await page.getByRole('tab', { name: /02 Design/ }).click();
  await page.getByRole('tab', { name: /Podziel na przyrosty/ }).click();
  await page.getByRole('button', { name: 'Zobacz, jak połączyć przyrosty z backlogiem' }).click();
  await expect(page.locator('.scenario-detail')).toBeVisible();
  await page.getByRole('button', { name: /^Wróć: Design/ }).click();
  await expect(page.locator('#process-block-detail h4')).toHaveText('Podziel na przyrosty');
});

test('the intent example links to backlog and restores the same example', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#/ai-native');
  await page.locator('[data-action="process-block"]').nth(2).click();
  await page.getByRole('button', { name: 'Zobacz relację intencji i backlogu' }).click();
  await expect(page.locator('.scenario-detail')).toBeVisible();
  await page.getByRole('button', { name: /^Wróć: Plan/ }).click();
  await expect(page.locator('.plan-story')).toHaveAttribute('data-plan-step', 'intent');
  await expect(page.getByRole('button', { name: 'Zobacz relację intencji i backlogu' })).toBeFocused();
});

test('bottom library remains usable and returns to the initiating module', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#/ai-native');
  await page.getByRole('tab', { name: '02 Ćwiczenia', exact: true }).click();
  await page.locator('.resource-library summary').click();
  await page.getByRole('tab', { name: 'Artefakty', exact: true }).click();
  await expect(page.locator('.artifact-detail')).toBeVisible();
  await expect(page.locator('#module-panel .module-heading h2')).toBeFocused();
  await page.getByRole('button', { name: 'Wróć: Ćwiczenia' }).click();
  await expect(page.locator('.quiz-card')).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Artefakty', exact: true })).toBeFocused();
});
