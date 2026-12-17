
import { test, expect } from '@playwright/test';
import { APIHelper } from '../utils/APIHelper';
import 'dotenv/config';

test('Practical 4 - Create and Retrieve Booking IDs',
    async ({ request }) => {

    const baseURL = process.env.BOOKER_BASE_URL
        || 'https://restful-booker.herokuapp.com';

    // TASK 1 - Generate dynamic test data

    const bookingData = APIHelper.generateBookingData();

    console.log('\nTASK 1 - Dynamic Test Data');

    console.log(JSON.stringify(bookingData, null, 2));


    // TASK 2 - Create booking using POST

    console.log('\nTASK 2 - Create Booking');

    const postResponse = await request.post(
        `${baseURL}/booking`,
        {
            data: bookingData,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        }
    );

    expect(postResponse.status()).toBe(200);

    expect(postResponse.statusText()).toBe('OK');

    expect(
        postResponse.headers()['content-type']
    ).toContain('application/json');

    const postBody = await postResponse.json();

    const bookingId = postBody.bookingid;

    expect(typeof bookingId).toBe('number');
    expect(bookingId).toBeGreaterThan(0);

    expect(postBody.booking).toEqual(bookingData);

    console.log('POST Status:', postResponse.status());

    console.log('Generated Booking ID:', bookingId);

    console.log('POST Response:');

    console.log(JSON.stringify(postBody, null, 2));

    console.log('Booking created successfully');


    // TASK 3 - Retrieve booking IDs using query parameters

    console.log('\nTASK 3 - Retrieve Booking IDs');

    const getResponse = await request.get(
        `${baseURL}/booking`,
        {
            params: {
                firstname: bookingData.firstname,
                lastname: bookingData.lastname
            },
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

    expect(Array.isArray(getBody)).toBe(true);

    expect(getBody.length).toBeGreaterThan(0);

    const retrievedIds = getBody.map(
        (booking: { bookingid: number }) => {

            expect(typeof booking.bookingid).toBe('number');

            expect(booking.bookingid).toBeGreaterThan(0);

            return booking.bookingid;
        }
    );

    console.log('GET Status:', getResponse.status());

    console.log('First Name:', bookingData.firstname);

    console.log('Last Name:', bookingData.lastname);

    console.log('Retrieved Booking IDs:', retrievedIds);

    console.log(JSON.stringify(getBody, null, 2));


    // TASK 4 - Validate the retrieved booking ID

    console.log('\nTASK 4 - Validate Booking ID');

    expect(retrievedIds).toContain(bookingId);

    console.log('Created Booking ID:', bookingId);

    console.log('Booking ID matched successfully');

    console.log('\nPractical 4 completed successfully');

});
