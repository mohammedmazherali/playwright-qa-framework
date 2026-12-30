import { test, expect } from '../../fixtures/test-fixtures';

test.describe('Inventory', () => {
  test('products are listed with names and prices', async ({ loggedInInventory }) => {
    const names = await loggedInInventory.itemNames();
    const prices = await loggedInInventory.itemPrices();
    expect(names.length).toBeGreaterThan(0);
    expect(prices).toHaveLength(names.length);
    expect(prices.every((p) => p > 0)).toBeTruthy();
  });

  test('sorting by price low-to-high orders prices ascending', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('lohi');
    const prices = await loggedInInventory.itemPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('sorting by name Z-to-A reverses alphabetical order', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('za');
    const names = await loggedInInventory.itemNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  test('adding items updates the cart badge', async ({ loggedInInventory }) => {
    await loggedInInventory.addItemToCart('Sauce Labs Backpack');
    await loggedInInventory.expectCartCount(1);
    await loggedInInventory.addItemToCart('Sauce Labs Bike Light');
    await loggedInInventory.expectCartCount(2);
  });
});
