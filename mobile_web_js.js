'use strict';

import { Eyes, Target } from "@applitools/eyes-selenium";
import webdriver from 'selenium-webdriver';

async function main() {
    const LOCAL_APPIUM = 'http://127.0.0.1:4723';

    // Initialize the eyes SDK
    const eyes = new Eyes();
    eyes.setConfiguration({
        apiKey: process.env.APPLITOOLS_API_KEY,
        // Optional: Add these for better results
        appName: 'Hello World!',
        testName: 'My first Appium web JS test!'
    });

    // Build the driver
    const driver = await new webdriver.Builder()
        .usingServer(LOCAL_APPIUM)
        .withCapabilities({
            'platformName': 'Android',
            'platformVersion': '16',
            'deviceName': 'pixel 9',
            'browserName': 'chrome',
            'appium:adbExecTimeout': 60000,

            // Add these Appium-specific capabilities
            'appium:automationName': 'UiAutomator2',
            'appium:newCommandTimeout': 300,
            //added timeout so api call will work
            'appium:chromedriverAutodownload': true,

        })
        .build();

    try {
        // Start the test - await this call
        await eyes.open(driver, 'Hello World!', 'My first Appium web JS test!');

        // Navigate to a website (example)
        await driver.get('https://applitools.com/helloworld');
        // Visual checkpoint #1
        await eyes.check('Hello!', Target.window());

        // Example: Click a button
        const button = await driver.findElement(webdriver.By.css('button'));
        await button.click();

        // Visual checkpoint #2
        await eyes.check('Click!', Target.window());

        // End the test - await this calls
        await eyes.close();
    } catch (error) {
        console.error('Test failed:', error);
        // Abort the test if there was an error
        await eyes.abortIfNotClosed();
    } finally {
        // Close the browser
        await driver.quit();
    }
}

main().catch(console.error);