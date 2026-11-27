import { test, expect } from '@playwright/test';

test('Plan separates originator, product decision, process support and optional consultation', async ({ page }) => {
  await page.goto('/#/ai-native');
  await expect(page.locator('.plan-role-summary')).toContainText('nie musisz rozpoczynać każdej rozmowy');
  await page.locator('.plan-team-details > summary').click();
  await page.locator('[data-action="plan-role"][data-value="dev"]').click();
  await expect(page.locator('#plan-role-description')).toContainText('W Plan nie implementujemy rozwiązania');
  await page.locator('[data-action="plan-role"][data-value="stakeholder"]').click();
  await expect(page.locator('#plan-role-description')).toContainText('Może sam rozpocząć rozmowę');
  await page.locator('[data-action="process-block"]').nth(2).click();
  await expect(page.locator('.plan-role-summary')).toContainText('nie jesteś dodatkowym obowiązkowym akceptującym');
  await expect(page.locator('.plan-handoff')).toContainText('Pytania nieblokujące projektowania');
  await page.locator('.plan-team-details > summary').click();
  await page.locator('[data-action="plan-role"][data-value="sm"]').click();
  await expect(page.locator('#plan-role-description')).toContainText('kiedy intent, spec i plan są gotowe');
  await expect(page.locator('#plan-role-description')).toContainText('nie tożsame role');
  await page.locator('.plan-sources > summary').click();
  await expect(page.locator('.plan-sources')).toContainText('osobna praca zespołu');
  await expect(page.locator('.plan-story')).toContainText('Agent może przygotować jego propozycję');
});
