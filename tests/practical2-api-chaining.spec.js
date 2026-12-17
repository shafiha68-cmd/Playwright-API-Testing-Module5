
const { test, expect } = require('@playwright/test');

require('dotenv').config();

test('Practical 2 - API Request Chaining', async ({ request }) => {

    const baseURL = process.env.BOOKER_BASE_URL;

    // Booking test data
    const bookingData = {
        firstname: 'Script',
        lastname: 'Execute',
        totalprice: 1200,
        depositpaid: true,
        bookingdates: {
            checkin: '2026-01-10',
            checkout: '2026-01-15'
        },
        additionalneeds: 'Breakfast'
    };

    // TASK 1: Create a booking

    console.log('\nTASK 1 - Create Booking');

    const createResponse = await request.post(
        `${baseURL}/booking`,
        {
            data: bookingData,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        }
    );

    expect(createResponse.status()).toBe(200);

    expect(createResponse.statusText()).toBe('OK');

    expect(
        createResponse.headers()['content-type']
    ).toContain('application/json');

    const createBody = await createResponse.json();

    const bookingId = createBody.bookingid;

    expect(bookingId).toBeGreaterThan(0);

    expect(createBody.booking).toEqual(bookingData);

    console.log('POST Status:', createResponse.status());
    console.log('Booking ID:', bookingId);
    console.log('Booking created successfully');
    console.log(JSON.stringify(createBody, null, 2));


    // TASK 2: Retrieve booking details

    console.log('\nTASK 2 - Retrieve Booking');

    const getResponse = await request.get(
        `${baseURL}/booking/${bookingId}`,
        {
            headers: {
                'Accept': 'application/json'
            }
        }
    );

    expect(getResponse.status()).toBe(200);

    expect(getResponse.statusText()).toBe('OK');

    expect(
        getResponse.headers()['content-type']
    ).toContain('application/json');

    const getBody = await getResponse.json();

    expect(getBody.firstname).toBe('Script');
    expect(getBody.lastname).toBe('Execute');
    expect(getBody.totalprice).toBe(1200);
    expect(getBody.depositpaid).toBe(true);

    expect(getBody.bookingdates.checkin)
        .toBe('2026-01-10');

    expect(getBody.bookingdates.checkout)
        .toBe('2026-01-15');

    expect(getBody.additionalneeds)
        .toBe('Breakfast');

    console.log('GET Status:', getResponse.status());
    console.log('All booking details validated');
    console.log(JSON.stringify(getBody, null, 2));


    // TASK 3: Generate authentication token

    console.log('\nTASK 3 - Generate Token');

    const authResponse = await request.post(
        `${baseURL}/auth`,
        {
            data: {
                username: process.env.BOOKER_USERNAME,
                password: process.env.BOOKER_PASSWORD
            },
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );

    expect(authResponse.status()).toBe(200);

    const authBody = await authResponse.json();

    const token = authBody.token;

    expect(token).toBeTruthy();

    console.log('AUTH Status:', authResponse.status());
    console.log('Authentication token generated successfully');


    // TASK 4: Delete booking

    console.log('\nTASK 4 - Delete Booking');

    const deleteResponse = await request.delete(
        `${baseURL}/booking/${bookingId}`,
        {
            headers: {
                'Cookie': `token=${token}`
            }
        }
    );

    expect(deleteResponse.status()).toBe(201);

    console.log('DELETE Status:', deleteResponse.status());
    console.log('Booking deleted successfully');


    // TASK 5: Verify booking deletion

    console.log('\nTASK 5 - Verify Booking Deletion');

    const verifyResponse = await request.get(
        `${baseURL}/booking/${bookingId}`
    );

    expect(verifyResponse.status()).toBe(404);

    console.log('GET Status:', verifyResponse.status());
    console.log('Deleted booking is no longer available');

    console.log('\nPractical 2 completed successfully');

});
