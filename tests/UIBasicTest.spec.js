const {test, expect} = require('@playwright/test')

test('First PlayWright Testcase', async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    console.log(await page.title());
});

test('Second PlayWright Testcase', async ({page}) =>
{
    await page.goto("https://www.google.com/");
    let pageTitle = await page.title();
    console.log(pageTitle);
    await expect(page).toHaveTitle("Google");
});
