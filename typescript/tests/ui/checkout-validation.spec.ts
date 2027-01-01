import { test } from '../../fixtures/test-fixtures';
import { CheckoutInfoInput } from '../../pages/CartPage';
import { checkoutInfo } from '../../utils/test-data';

/**
 * Data-driven negative coverage for checkout step one.
 *
 * SauceDemo validates required fields in first-name, last-name,
 * postal-code order, so each case supplies every field before the one
 * under test and omits only that field. That isolates one validation
 * rule per case instead of always tripping the first-name check.
 */
const missingFieldCases: Array<{
  field: string;
  info: Partial<CheckoutInfoInput>;
  error: string;
}> = [
  {
    field: 'first name',
    info: { lastName: checkoutInfo.lastName, postalCode: checkoutInfo.postalCode },
    error: 'First Name is required',
  },
  {
    field: 'last name',
    info: { firstName: checkoutInfo.firstName, postalCode: checkoutInfo.postalCode },
    error: 'Last Name is required',
  },
  {
    field: 'postal code',
    info: { firstName: checkoutInfo.firstName, lastName: checkoutInfo.lastName },
    error: 'Postal Code is required',
  },
];

test.describe('Checkout form validation', () => {
  for (const { field, info, error } of missingFieldCases) {
    test(`checkout is blocked when ${field} is missing @regression`, async ({
      loggedInInventory,
      cartPage,
    }) => {
      await loggedInInventory.addItemToCart('Sauce Labs Backpack');
      await loggedInInventory.openCart();
      await cartPage.expectItemCount(1);

      await cartPage.beginCheckout();
      await cartPage.submitCheckoutInfo(info);

      await cartPage.expectCheckoutError(error);
    });
  }
});
