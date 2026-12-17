
import { faker } from '@faker-js/faker';

export class APIHelper {

    static generateBookingData() {

        return {
            firstname: faker.person.firstName(),
            lastname: faker.person.lastName(),

            totalprice: faker.number.int({
                min: 1000,
                max: 10000
            }),

            depositpaid: true,

            bookingdates: {
                checkin: '2027-01-10',
                checkout: '2027-01-15'
            },

            additionalneeds: 'Breakfast'
        };
    }
}
