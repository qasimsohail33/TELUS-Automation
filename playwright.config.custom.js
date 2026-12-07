require('dotenv').config();
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    timeout: 50 * 1000,
    expect: {
        timeout: 30*1000
    }
    ,
    fullyParallel: true,
    retries: 0,
    reporter: 'html',
    use: {
        trace: 'on',
        screenshot : 'only-on-failure',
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
