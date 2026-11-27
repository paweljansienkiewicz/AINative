import { test, expect } from '@playwright/test';

test('Plan distinguishes primary participants, process support and optional consultation', async ({ page }) => {
  await page.goto('/#/ai-native');
  await expect(page.locator('.team-section-intro')).toContainText('przede wszystkim z PO i interesariuszami');
  await page.locator('[data-action="plan-role"][data-value="dev"]').click();
  await expect(page.locator('#plan-role-description')).toContainText('W Plan nie implementujemy rozwiązania');
  await page.locator('[data-action="plan-role"][data-value="sm"]').click();
  await expect(page.locator('#plan-role-description')).toContainText('kiedy intent, spec i plan są gotowe');
  await expect(page.locator('#plan-role-description')).toContainText('nie tożsame role');
  await page.locator('[data-action="plan-role"][data-value="stakeholder"]').click();
  await expect(page.locator('#plan-role-description')).toContainText('Może sam rozpocząć rozmowę');
  await expect(page.locator('.intent-backlog-flow li')).toHaveCount(5);
  await expect(page.locator('.plan-backlog-example')).toContainText('propozycja do weryfikacji');
  await expect(page.locator('.process-agreements')).toContainText('Nie każde przekazanie jest hookiem');
});
