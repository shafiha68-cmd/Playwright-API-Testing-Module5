
const { test, expect } = require('@playwright/test');

test('Practical 1 - Network Mocking Using Playwright', async ({ page }) => {

    // Step 1: Prepare custom mock data
    const mockData = [
        {
            name: 'mockApple',
            id: 101
        },
        {
            name: 'mockMango',
            id: 102
        }
    ];

    // Step 2: Intercept the fruits API request
    await page.route('**/api/v1/fruits', async (route) => {

        console.log('Fruit API request intercepted');

        // Step 3: Return custom mock response
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(mockData)
        });

        console.log('Mock response returned successfully');
    });

    // Step 4: Launch the application
    await page.goto('https://demo.playwright.dev/api-mocking/');

    // Step 5: Verify mockApple is displayed
    await expect(
        page.getByText('mockApple', { exact: true })
    ).toBeVisible();

    console.log('mockApple is displayed successfully');

    // Step 6: Verify mockMango is displayed
    await expect(
        page.getByText('mockMango', { exact: true })
    ).toBeVisible();

    console.log('mockMango is displayed successfully');

    // Step 7: Capture screenshot
    await page.screenshot({
        path: 'screenshots/P1-01-network-mocking-success.png',
        fullPage: true
    });

    // Step 8: Wait for visual observation
    await page.waitForTimeout(3000);

    console.log('Practical 1 completed successfully');

});

