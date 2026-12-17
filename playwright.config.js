
const { defineConfig, devices } = require('@playwright/test');

require('dotenv').config();

module.exports = defineConfig({

    testDir: './tests',

    fullyParallel: true,

    timeout: 60000,

    expect: {
        timeout: 10000
    },

    retries: process.env.CI ? 2 : 0,

    workers: 1,

    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    use: {
        headless: !!process.env.CI,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'retain-on-failure'
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        }
    ]
});
