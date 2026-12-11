require('dotenv').config();
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    timeout: 30 * 1000,

    expect: {
        timeout: 30*1000
    }
    ,

    fullyParallel: true,

    retries: 0,

    reporter: [
    ['list'],
    ['allure-playwright'],
    ['junit', { outputFile: 'test-results/junit.xml' }]

],

    use: {
        trace: 'on',
    },

    projects: [
        {
            name: 'chromium',
            use: {
                browserName: 'chromium',
            },
        },
    ],
});
