const { test, expect } = require('@playwright/test');

test('GET a user', async ({ request }) => {
  const res = await request.get('https://jsonplaceholder.typicode.com/users/1');
  expect(res).toBeOK();                          // status 200 to 299
  const body = await res.json();
  expect(body.name).toBe('Leanne Graham');
});

test('POST a post', async ({ request }) => {
  const res = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: { title: 'hello', body: 'playwright', userId: 1 },
  });
  expect(res.status()).toBe(201);
  expect(await res.json()).toMatchObject({ title: 'hello', userId: 1 });

  console.log(await res.json());
});