import { test, expect } from '@playwright/test';

test.describe('Users API - /users', () => {
  test('gets a single existing user by id', async ({ request }) => {
    const response = await request.get('/users/1');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.username).toBe('emilys');
    expect(body.email).toBe('emily.johnson@x.dummyjson.com');
  });

  test('returns 404 for a user id that does not exist', async ({ request }) => {
    const response = await request.get('/users/9999');

    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body.message).toBe("User with id '9999' not found");
  });

  test('creates a new user', async ({ request }) => {
    const response = await request.post('/users/add', {
      data: {
        firstName: 'Ada',
        lastName: 'Lovelace',
        age: 36,
      },
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.id).toBeTruthy();
    expect(body.firstName).toBe('Ada');
    expect(body.lastName).toBe('Lovelace');
    expect(body.age).toBe(36);
  });

  test('updates an existing user', async ({ request }) => {
    const response = await request.put('/users/1', {
      data: { firstName: 'Emilia' },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.firstName).toBe('Emilia');
    expect(body.id).toBe(1);
  });

  test('returns 404 when updating a user id that does not exist', async ({ request }) => {
    const response = await request.put('/users/9999', { data: { firstName: 'Emilia' } });

    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body.message).toBe("User with id '9999' not found");
  });
});
