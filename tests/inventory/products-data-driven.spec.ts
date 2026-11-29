import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { InventoryPage } from '../../src/pages/InventoryPage';
import { Product } from '../../src/data/types';
import products from '../../test-data/products.json';

// Runs before EACH test: every test gets a fresh, logged-in page
test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');
});

// For each product in the JSON file, create a group of tests
for (const product of products as Product[]) {
  test.describe(`product: ${product.id}`, () => {

    test('shows the correct price', async ({ page }) => {
      const productCard = page.getByTestId('inventory-item').filter({ hasText: product.name });

      await expect(productCard.getByTestId('inventory-item-price')).toHaveText(product.price);
    });

    test('can be added to the cart', async ({ page }) => {
      const inventory = new InventoryPage(page);

      await inventory.addToCart(product.name);

      await expect(inventory.shoppingCartBadge).toHaveText('1');
    });

  });
}