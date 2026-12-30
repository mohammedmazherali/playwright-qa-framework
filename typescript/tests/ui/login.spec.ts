import { test, expect } from '../../fixtures/test-fixtures';
import { users } from '../../utils/test-data';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in and lands on inventory', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
    expect(await inventoryPage.itemCount()).toBeGreaterThan(0);
  });

  test('locked out user sees a clear error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectErrorContaining('locked out');
  });

  test('invalid password is rejected', async ({ loginPage }) => {
    await loginPage.login(users.invalid.username, users.invalid.password);
    await loginPage.expectErrorContaining('Username and password do not match');
  });

  test('empty credentials require a username', async ({ loginPage }) => {
    await loginPage.login('', '');
    await loginPage.expectErrorContaining('Username is required');
  });
});
