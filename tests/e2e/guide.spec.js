import { test, expect } from '@playwright/test';

import { moduleName, selectModule } from './navigation.js';
const guide = async page => page.goto('/#/ai-native');
const moduleTab = (page, name) => page.getByRole('tab', { name: moduleName(name), exact: true });

test('the default page shows the guide and all stages work', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.getByRole('navigation').getByRole('link', { name: 'AI-Native SDLC' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI-Native SDLC');
  for (const name of ['Design', 'Build', 'Test', 'Deploy', 'Maintain', 'Plan']) {
    await page.getByRole('tab', { name: new RegExp(name) }).click();
    await expect(page.locator('.stage-title')).toContainText(name);
  }
  await page.reload();
  await expect(page.locator('#process-block-detail h4')).toHaveText('Zbierz kontekst');
  expect(errors).toEqual([]);
});

test('artifact explorer, annotations, downloads and safe local workshop', async ({ page }) => {
  await guide(page);
  await selectModule(page, '02 Artefakty');
  for (const name of ['spec.md', 'plan.md', 'CLAUDE.md', 'SKILL.md', 'Dowody CI', 'intent.md']) {
    await page.getByRole('tab', { name, exact: true }).click();
    await expect(page.locator('.document-toolbar')).toContainText(name);
  }
  await page.getByRole('button', { name: /Zakres i wyłączenia/ }).click();
  await expect(page.locator('.annotation h4')).toHaveText('Zakres i wyłączenia');
  const exampleDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Pobierz przykład intent.md' }).click();
  expect((await exampleDownload).suggestedFilename()).toBe('intent-przyklad.md');
  await page.getByRole('button', { name: 'Otwórz warsztat' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByLabel('Jaki problem obserwujesz?').fill('<script>alert("test")</script> Klienci dzwonią.');
  await page.getByLabel('Kto ma odczuć zmianę?').fill('Klienci portalu');
  await page.getByLabel('Jaki efekt chcesz uzyskać?').fill('Samodzielny odczyt statusu');
  await page.getByLabel('Co wchodzi do zakresu?').fill('Bieżący status');
  await page.getByLabel('Co jest poza zakresem?').fill('Historia');
  await page.getByLabel('Jak sprawdzisz efekt?').fill('Kontakty o status; baseline do ustalenia');
  await page.getByRole('button', { name: 'Ułóż szkic intent.md' }).click();
  await expect(page.locator('#intent-preview')).toContainText('<script>alert("test")</script>');
  expect(await page.locator('#intent-output script').count()).toBe(0);
  const draftDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Pobierz .md' }).click();
  expect((await draftDownload).suggestedFilename()).toBe('intent.md');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
});

test('backlog scenarios remain available without completion controls', async ({ page }) => {
  await guide(page);
  await selectModule(page, '03 Backlog');
  for (const name of ['Większa inicjatywa', 'Drobna poprawka', 'Duży backlog', 'Jedna mała funkcja']) {
    await page.getByRole('tab', { name: new RegExp(name) }).click();
    await expect(page.locator('.scenario-detail')).toBeVisible();
  }
  await expect(page.locator('.completion-bar')).toHaveCount(0);
  await expect(page.locator('#progress-label')).toHaveCount(0);
});

test('quiz gives feedback, correct score, saved results and a working retry', async ({ page }) => {
  await guide(page);
  await selectModule(page, '04 Ćwiczenia');
  await expect(page.getByRole('button', { name: 'Sprawdź odpowiedź' })).toBeDisabled();
  const answers = [1, 1, 2, 0, 2];
  for (let i = 0; i < answers.length; i++) {
    await page.locator('.quiz-answer').nth(answers[i]).click();
    await page.getByRole('button', { name: 'Sprawdź odpowiedź' }).click();
    await expect(page.locator('.quiz-feedback')).toContainText('Właśnie tak.');
    await page.getByRole('button', { name: i === 4 ? 'Zobacz podsumowanie' : 'Następny scenariusz' }).click();
  }
  await expect(page.locator('.quiz-result h3')).toHaveText('5 / 5');
  await page.reload();
  await selectModule(page, '04 Ćwiczenia');
  await expect(page.locator('.quiz-result h3')).toHaveText('5 / 5');
  await page.getByRole('button', { name: 'Przejdź ćwiczenie ponownie' }).click();
  await expect(page.locator('.quiz-top')).toContainText('Scenariusz 1 z 5');
});

test('process navigation selects the first block of the next stage', async ({ page }) => {
  await guide(page);
  await expect(page.getByRole('button', { name: 'Poprzedni etap', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Następny etap', exact: true }).click();
  await expect(page.locator('.stage-title')).toContainText('Co dokładnie ma robić produkt?');
  await expect(page.locator('#process-block-detail h4')).toHaveText('Poznaj możliwości');
  await expect(page.locator('[data-action="process-block"]').first()).toHaveAttribute('aria-selected', 'true');
});

test('skip link moves focus without navigating away from the guide', async ({ page }) => {
  await guide(page);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Przejdź do treści' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  await expect(page).toHaveURL(/#\/ai-native$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI-Native SDLC');
});

test('tabs support keyboard navigation; dialogs close with Escape', async ({ page }) => {
  await guide(page);
  await page.getByRole('tab', { name: /Plan/ }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: /Design/ })).toBeFocused();
  await expect(page.locator('.stage-title')).toContainText('Co dokładnie');
  await page.getByRole('button', { name: 'O źródłach i granicach opracowania' }).click();
  await expect(page.locator('#sources-dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#sources-dialog')).not.toBeVisible();
});

for (const width of [375, 768, 1440]) {
  test(`layout has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    if (width === 1440) await page.screenshot({ path: 'test-results/home-desktop.png', fullPage: true });
    if (width === 375) await page.screenshot({ path: 'test-results/home-mobile.png', fullPage: true });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await guide(page);
    for (const name of ['01 Proces', '02 Artefakty', '03 Backlog', '04 Ćwiczenia']) {
      await selectModule(page, name);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    if (width === 1440) {
      await moduleTab(page, '01 Proces').click();
      await page.screenshot({ path: 'test-results/guide-desktop.png', fullPage: true });
    }
    if (width === 375) {
      await moduleTab(page, '01 Proces').click();
      await page.screenshot({ path: 'test-results/guide-mobile.png', fullPage: true });
    }
  });
}
