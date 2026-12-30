import { test, expect } from '@playwright/test';
import { apiBaseUrl } from '../../utils/test-data';

/**
 * API specs using Playwright's request context against JSONPlaceholder,
 * a public fake REST API. Validates status codes, response shape,
 * and data integrity — the same checks applied to enterprise services.
 */
test.describe('Users API', () => {
  test('GET /users returns a list of users with expected shape', async ({ request }) => {
    const response = await request.get(`${apiBaseUrl}/users`);
    expect(response.ok()).toBeTruthy();
    const users = await response.json();
    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBeGreaterThan(0);
    for (const user of users) {
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('name');
      expect(user).toHaveProperty('email');
      expect(user.email).toContain('@');
    }
  });

  test('GET /users/1 returns a single user', async ({ request }) => {
    const response = await request.get(`${apiBaseUrl}/users/1`);
    expect(response.status()).toBe(200);
    const user = await response.json();
    expect(user.id).toBe(1);
    expect(typeof user.username).toBe('string');
  });

  test('GET unknown user returns 404', async ({ request }) => {
    const response = await request.get(`${apiBaseUrl}/users/99999`);
    expect(response.status()).toBe(404);
  });

  test('POST /users creates a user (echoed payload)', async ({ request }) => {
    const payload = { name: 'Mohammed Ali', email: 'ali1209mazher@gmail.com' };
    const response = await request.post(`${apiBaseUrl}/users`, { data: payload });
    expect(response.status()).toBe(201);
    const created = await response.json();
    expect(created.name).toBe(payload.name);
    expect(created.email).toBe(payload.email);
    expect(created).toHaveProperty('id');
  });

  test('GET /posts?userId=1 filters posts by user', async ({ request }) => {
    const response = await request.get(`${apiBaseUrl}/posts`, { params: { userId: 1 } });
    expect(response.ok()).toBeTruthy();
    const posts = await response.json();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts.every((p: { userId: number }) => p.userId === 1)).toBeTruthy();
  });
});
