import { test, expect } from '@playwright/test';

// Repeats the manual steps recorded with Codegen
async function search(page, term) {
  await page.goto('https://sauce-demo.myshopify.com/');
  await page.getByRole('banner').getByRole('link', { name: 'Search' }).click();
  await page.getByRole('textbox', { name: 'Search' }).fill(term);
  await page.getByRole('textbox', { name: 'Search' }).press('Enter');
}

test.describe('Search', () => {
  test('SRCH-02: partial name returns both jackets', async ({ page }) => {
    await search(page, 'jacket');

    await expect(page.getByRole('link', { name: /grey jacket/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /noir jacket/i }).first()).toBeVisible();
  });

  test('SRCH-04: no match shows a no-results message', async ({ page }) => {
    await search(page, 'abcde');

    await expect(page.getByText(/no results found/i)).toBeVisible();
  });
});