import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { websiteIntent } from '../../src/case-study.js';
import { selectModule } from './navigation.js';

test('the whole guide uses the website case study and downloads the shared intent', async ({ page }) => {
  await page.goto('/#/ai-native');
  await expect(page.locator('.case-study-intro')).toContainText('Prześledźmy możliwy proces powstawania tej strony');
  await expect(page.locator('#process-block-detail .example-box')).toHaveCount(0);
  await expect(page.locator('.case-study-intro')).not.toContainText('Nasz produkt');
  await expect(page.locator('.plan-paper pre').last()).toHaveText(websiteIntent);
  const pendingDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Pobierz intent.md tej strony' }).click();
  const download = await pendingDownload;
  expect(download.suggestedFilename()).toBe('intent.md');
  expect(await readFile(await download.path(), 'utf8')).toBe(websiteIntent);
  for (const stage of ['Design', 'Build', 'Test', 'Deploy', 'Maintain']) {
    await page.getByRole('tab', { name: new RegExp(stage) }).click();
    await expect(page.locator('.example-tag')).toContainText('budujemy tę stronę');
    await expect(page.locator('#module-panel')).not.toContainText('ADO-1234');
    await expect(page.locator('#module-panel')).not.toContainText('status zgłoszenia');
  }
  for (const name of ['02 Artefakty', '03 Backlog', '04 Ćwiczenia']) {
    await selectModule(page, name);
    await expect(page.locator('#module-panel')).not.toContainText('ADO-1234');
    await expect(page.locator('#module-panel')).not.toContainText('status zgłoszenia');
  }
});

test('portraits are local, animate on selection, preserve focus and respect reduced motion', async ({ page }) => {
  const external = [];
  page.on('request', request => {
    if (!request.url().startsWith('http://127.0.0.1:4173') && !request.url().startsWith('data:')) external.push(request.url());
  });
  await page.goto('/#/ai-native');
  const sm = page.locator('[data-action="plan-role"][data-value="sm"]');
  await sm.scrollIntoViewIfNeeded();
  await expect(page.locator('.team-portrait img')).toHaveCount(4);
  for (const image of await page.locator('.team-portrait img').all()) {
    await expect(image).toHaveJSProperty('complete', true);
    expect(await image.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  }
  await sm.focus();
  await page.keyboard.press('Enter');
  await expect(sm).toBeFocused();
  await expect(sm).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#plan-role-description')).toContainText('małe iteracje');
  await expect(sm.locator('img')).toHaveCSS('animation-name', 'portrait-greeting');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(sm.locator('img')).toHaveCSS('animation-name', 'none');
  await sm.hover();
  await expect(sm.locator('img')).toHaveCSS('transform', 'none');
  expect(external).toEqual([]);
});
