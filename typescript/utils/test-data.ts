/**
 * Centralized test data. Credentials are the public SauceDemo demo account —
 * override via environment variables for other environments.
 */
export const users = {
  standard: {
    username: process.env.DEMO_USERNAME ?? 'standard_user',
    password: process.env.DEMO_PASSWORD ?? 'secret_sauce',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  invalid: {
    username: 'standard_user',
    password: 'wrong_password',
  },
} as const;

export const checkoutInfo = {
  firstName: 'Mohammed',
  lastName: 'Ali',
  postalCode: '02864',
} as const;

export const apiBaseUrl =
  process.env.API_URL ?? 'https://jsonplaceholder.typicode.com';
