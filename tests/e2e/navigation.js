export const moduleName = name => ({ '02 Artefakty': 'Artefakty', '03 Backlog': 'Backlog', '04 Ćwiczenia': '02 Ćwiczenia' })[name] || name;

export async function selectModule(page, name) {
  if (['02 Artefakty', '03 Backlog'].includes(name)) {
    const details = page.locator('.supplementary-materials');
    if (!(await details.evaluate(element => element.open))) await details.locator('summary').click();
  }
  await page.getByRole('tab', { name: moduleName(name), exact: true }).click();
}
