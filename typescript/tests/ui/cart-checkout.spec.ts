import { test, expect } from '../../fixtures/test-fixtures';
import { checkoutInfo } from '../../utils/test-data';

test.describe('Cart and checkout', () => {
  test('user can complete checkout end to end', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addItemToCart('Sauce Labs Backpack');
    await loggedInInventory.openCart();
    await cartPage.expectItemCount(1);
    await cartPage.checkout(checkoutInfo.firstName, checkoutInfo.lastName, checkoutInfo.postalCode);
    await expect(cartPage.summaryTotal).toContainText('Total:');
    await cartPage.finish();
    await cartPage.expectOrderComplete();
  });

  test('removing an item empties the cart', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addItemToCart('Sauce Labs Onesie');
    await loggedInInventory.openCart();
    await cartPage.expectItemCount(1);
    await cartPage.removeItem('Sauce Labs Onesie');
    await cartPage.expectItemCount(0);
  });
});
