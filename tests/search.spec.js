const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.getByRole('button', { name: /close welcome banner/i }).click();
  await page.getByRole('button', { name: /dismiss cookie message/i }).click();
  await expect(page.getByText('All Products', { exact: true })).toBeVisible();
});

test('JS-TC-01: поиск orange находит две ожидаемые позиции', async ({ page }) => {
  await page.getByRole('button', { name: 'Open search', exact: true }).click();
  const searchField = page.getByRole('textbox');
  await searchField.fill('orange');
  await searchField.press('Enter');

  await expect(page.getByText('Search Results - orange', { exact: true })).toBeVisible();

  const productCards = page.locator('mat-card').filter({ has: page.locator('.name') });
  await expect(productCards).toHaveCount(2);
  await expect(productCards.getByText('OWASP SSL Advanced Forensic Tool (O-Saft)', { exact: true })).toBeVisible();
  await expect(productCards.getByText('Orange Juice (1000ml)', { exact: true })).toBeVisible();
});

test('JS-TC-02: поиск без совпадений показывает пустую выдачу', async ({ page }) => {
  await page.getByRole('button', { name: 'Open search', exact: true }).click();
  const searchField = page.getByRole('textbox');
  await searchField.fill('zzzzpr7nomatch');
  await searchField.press('Enter');

  await expect(page.getByText('No results found', { exact: true })).toBeVisible();
  await expect(page.getByText("Try adjusting your search to find what you're looking for.", { exact: true })).toBeVisible();

  const productCards = page.locator('mat-card').filter({ has: page.locator('.name') });
  await expect(productCards).toHaveCount(0);
});
