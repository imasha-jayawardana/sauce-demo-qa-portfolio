import { test, expect } from '@playwright/test';

async function addGreyJacketAndOpenCart(page) {
  await page.goto('https://sauce-demo.myshopify.com/');
  await page.getByRole('link', { name: /grey jacket/i }).first().click();

  await Promise.all([
    page.waitForResponse((res) => res.url().includes('/cart/add')),
    page.getByRole('button', { name: 'Add to Cart' }).click(),
  ]);

  await page.goto('https://sauce-demo.myshopify.com/cart');
}

test.describe('Cart', () => {
  test('CART-01: adding a product shows it in the cart', async ({ page }) => {
    await addGreyJacketAndOpenCart(page);

    await expect(page.getByRole('link', { name: 'Grey jacket - Grey jacket' }).first()).toBeVisible();
    await expect(page.getByText(/55\.00/).
    filter({ visible: true }).first()).toBeVisible();
  });

  test('CART-11: item is still in the cart after a refresh', async ({ page }) => {
    await addGreyJacketAndOpenCart(page);
    await page.reload();

    await expect(page.getByRole('link', { name: 'Grey jacket - Grey jacket' }).first()).toBeVisible();
  });
});