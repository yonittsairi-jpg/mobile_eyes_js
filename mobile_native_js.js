'use strict';
import { Eyes } from "@applitools/eyes-selenium";
import webdriver from 'selenium-webdriver';

async function main() {
    // Set desired capabilities. NOTE: selenium-webdriver should be version 3.x to be compatible with eyes.selenium

       var desiredCaps = {
            browserName: '',
               'platformName': 'Android',
               'platformVersion': '16',
               'deviceName': 'pixel 9',
               'appium:adbExecTimeout': 60000,
               'appium:automationName': 'UiAutomator2',
           app:'https://applitoolsnmlresources.z19.web.core.windows.net/Tutorials/eyes-android-hello-world.apk'
        },
        // Open the app.
        driver = new webdriver.Builder()
            .usingServer('http://localhost:4723')
            .withCapabilities(desiredCaps)
            .build();

    // Initialize the eyes SDK and set your private API key.
    const eyes = new Eyes();
    eyes.setApiKey(process.env.APPLITOOLS_API_KEY);

    try {
        // Start the test.
         await eyes.open(driver, 'Contacts', 'My first Appium native JS test!');

        // Visual UI testing.
        await eyes.checkWindow('Contact list!');

        // End the test.
       await eyes.close();
    } finally {
        // Close the app.
        driver.quit();

        // If the test was aborted before eyes.close was called, ends the test as aborted.
      await  eyes.abortIfNotClosed();
    }
}

main();