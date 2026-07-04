import { test, expect } from '@playwright/test';

test.describe('Auth API - /auth/login', () => {
  test('logs in successfully with valid credentials', async ({ request }) => {
    const response = await request.post('/auth/login', {
      data: {
        username: 'emilys',
        password: 'emilyspass',
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.username).toBe('emilys');
    expect(body.accessToken).toBeTruthy();
    expect(body.refreshToken).toBeTruthy();
  });

  test('rejects login with an incorrect password', async ({ request }) => {
    const response = await request.post('/auth/login', {
      data: {
        username: 'emilys',
        password: 'wrongpass',
      },
    });

    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body.message).toBe('Invalid credentials');
  });

  test('rejects login when password is missing', async ({ request }) => {
    const response = await request.post('/auth/login', {
      data: {
        username: 'emilys',
      },
    });

    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body.message).toBe('Username and password required');
  });
});
