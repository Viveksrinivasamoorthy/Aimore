const { test, expect } = require('@playwright/test');

test.use({ baseURL: 'https://restful-booker.herokuapp.com' });
test.describe.configure({ mode: 'serial' });   // run in order, stop if one fails

let token;       // filled in step 1, used in steps 4 and 5
let bookingId;   // filled in step 2, used in steps 3, 4 and 5

const newBooking = {
  firstname: 'Priya',
  lastname: 'Kumar',
  totalprice: 1200,
  depositpaid: true,
  bookingdates: { checkin: '2026-12-01', checkout: '2026-12-05' },
  additionalneeds: 'Breakfast',
};

test('1. get auth token', async ({ request }) => {
  console.log('STEP 1: POST /auth  (ask the server for a token)');
  const res = await request.post('/auth', {
    data: { username: 'admin', password: 'password123' },
  });
  console.log('  status:', res.status());
  expect(res).toBeOK();

  const body = await res.json();
  token = body.token;
  console.log('  token received:', token);
  expect(token).toBeTruthy();
}); 

test('2. create booking', async ({ request }) => {
  console.log('STEP 2: POST /booking  (create a booking for', newBooking.firstname + ')');
  const res = await request.post('/booking', { data: newBooking });
  console.log('  status:', res.status());

  const body = await res.json();
  console.log('  response body:', JSON.stringify(body, null, 2));

  bookingId = body.bookingid;
  console.log('  saved bookingId:', bookingId);

  expect(res.status()).toBe(200);
  expect(body.booking).toMatchObject(newBooking);
});

test('3. read it back', async ({ request }) => {
  console.log(`STEP 3: GET /booking/${bookingId}  (read the booking back)`);
  const res = await request.get(`/booking/${bookingId}`, {
    headers: { Accept: 'application/json' },
  });
  console.log('  status:', res.status());

  const body = await res.json();
  console.log('  response body:', JSON.stringify(body));

  expect(res).toBeOK();
  expect(body).toMatchObject(newBooking);
});

test('4. update price', async ({ request }) => {
  console.log(`STEP 4: PUT /booking/${bookingId}  (change totalprice 1200 -> 1500)`);
  const res = await request.put(`/booking/${bookingId}`, {
    headers: { Cookie: `token=${token}`, Accept: 'application/json' },
    data: { ...newBooking, totalprice: 1500 },
  });
  console.log('  status:', res.status());

  const body = await res.json();
  console.log('  new totalprice from server:', body.totalprice);

  expect(res).toBeOK();
  expect(body.totalprice).toBe(1500);
});

test('5. delete and confirm it is gone', async ({ request }) => {
  console.log(`STEP 5a: DELETE /booking/${bookingId}`);
  const del = await request.delete(`/booking/${bookingId}`, {
    headers: { Cookie: `token=${token}` },
  });
  console.log('  delete status:', del.status());
  console.log('  delete body:', await del.text());
  expect(del.status()).toBe(201);   // this practice API returns 201 for delete; confirm on your run

  console.log(`STEP 5b: GET /booking/${bookingId}  (should be 404 now)`);
  const res = await request.get(`/booking/${bookingId}`);
  console.log('  status:', res.status());
  expect(res.status()).toBe(404);
}); 