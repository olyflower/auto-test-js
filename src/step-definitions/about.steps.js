const { Given, When, Then } = require("@wdio/cucumber-framework");
const AboutPage = require("../po/pages/about.page");

const aboutPage = new AboutPage();

let originalHandle;

Given("I am on the about page", async function () {
	this.page = aboutPage;
	await aboutPage.open();
});

When("I click the TypeScript link", async () => {
	originalHandle = await browser.getWindowHandle();

	await aboutPage.clickTypescriptLink();

	await browser.waitUntil(
		async () => (await browser.getWindowHandles()).length === 2,
		{ timeoutMsg: "New tab with TypeScript website was not opened" },
	);

	const handles = await browser.getWindowHandles();
	const newHandle = handles.find((handle) => handle !== originalHandle);

	await browser.switchToWindow(newHandle);
});

Then("the TypeScript website should open in a new tab", async () => {
	await expect(browser).toHaveUrl(
		expect.stringContaining("typescriptlang.org"),
	);

	await browser.closeWindow();
	await browser.switchToWindow(originalHandle);
});
