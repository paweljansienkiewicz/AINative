import { test, expect } from '@playwright/test';

async function expectAlignedPairs(locator, selectors, columns) {
  const rows = await locator.evaluateAll((elements, selectors) => elements.map(element =>
    selectors.map(selector => element.querySelector(selector).getBoundingClientRect().top)), selectors);
  for (let i = 0; i < rows.length; i += columns) {
    for (let j = i + 1; j < Math.min(i + columns, rows.length); j++) {
      for (let k = 0; k < selectors.length; k++) {
        expect(Math.abs(rows[i][k] - rows[j][k])).toBeLessThan(1);
      }
    }
  }
}

for (const width of [375, 768, 900, 1440]) {
  test(`readable text and aligned neighboring sections at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/#/ai-native');
    const hero = await page.locator('.guide-hero').evaluate(el => {
      const heading = el.querySelector('.editorial-headline').getBoundingClientRect();
      const lead = el.querySelector('.hero-intro');
      const rect = lead.getBoundingClientRect();
      return { headingLeft: heading.left, leadLeft: rect.left, gap: rect.top - heading.bottom, font: parseFloat(getComputedStyle(lead).fontSize) };
    });
    expect(Math.abs(hero.headingLeft - hero.leadLeft)).toBeLessThan(1);
    expect(hero.gap).toBeGreaterThanOrEqual(16);
    expect(hero.gap).toBeLessThanOrEqual(24);
    expect(hero.font).toBeGreaterThanOrEqual(16);
    for (let stage = 0; stage < 6; stage++) {
      await page.locator('[data-action="stage"][role="tab"]').nth(stage).click();
      for (let block = 0; block < 3; block++) {
        await page.locator('[data-action="process-block"]').nth(block).click();
        if (width > 800) {
          const positions = await page.locator('.process-workspace').evaluate(el => {
            const top = selector => el.querySelector(selector).getBoundingClientRect().top;
            return { question: top('.stage-title h3'), title: top('.process-block-detail h4'), rail: top('.process-rail-body'), detail: top('.process-detail-body') };
          });
          expect(Math.abs(positions.question - positions.title)).toBeLessThan(1);
          expect(Math.abs(positions.rail - positions.detail)).toBeLessThan(1);
        }
        if (width > 600) {
          await expectAlignedPairs(page.locator('.process-block-facts > div'), ['dt', 'dd'], 2);
        }
        if (stage === 0 && width > 700) {
          await expectAlignedPairs(page.locator('.plan-role-summary > div'), ['dt', 'dd'], 2);
        }
        const fontSize = await page.locator('.process-block-facts dd').first().evaluate(el => parseFloat(getComputedStyle(el).fontSize));
        expect(fontSize).toBeGreaterThanOrEqual(16);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      }
    }
    await page.locator('[data-action="stage"][role="tab"]').first().click();
    await page.locator('[data-action="process-block"]').nth(1).click();
    if (width > 700) {
      for (const contrast of await page.locator('.plan-contrast').all()) {
        await expectAlignedPairs(contrast.locator(':scope > div'), ['span', 'p'], 2);
      }
    }
    await page.locator('.plan-team-details > summary').click();
    await expectAlignedPairs(page.locator('.team-person'), ['strong', '.team-person-label', '.team-person-question'], width > 700 ? 4 : 2);
    await page.locator('.process-workspace').screenshot({ path: `test-results/typography-${width}.png` });
  });
}

test('long labels share a heading track rather than shifting neighboring body text', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 1000 });
  await page.goto('/#/ai-native');
  await page.locator('.process-block-facts dt').nth(1).evaluate(el => {
    el.textContent = 'Dłuższy nagłówek, który musi zająć kilka wierszy i nadal zachować wyrównanie opisu';
  });
  await expectAlignedPairs(page.locator('.process-block-facts > div'), ['dt', 'dd'], 2);
  await page.locator('.stage-title h3').evaluate(el => {
    el.textContent = 'Dłuższe pytanie etapu, które zajmuje kilka wierszy w lewej kolumnie';
  });
  const positions = await page.locator('.process-workspace').evaluate(el => {
    const top = selector => el.querySelector(selector).getBoundingClientRect().top;
    return [top('.stage-title h3'), top('.process-block-detail h4'), top('.process-rail-body'), top('.process-detail-body')];
  });
  expect(Math.abs(positions[0] - positions[1])).toBeLessThan(1);
  expect(Math.abs(positions[2] - positions[3])).toBeLessThan(1);
});
