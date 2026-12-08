const AboutPage = require("../po/pages/about.page");
const aboutPage = new AboutPage();

describe("About page", () => {
	beforeEach(async () => {
		await aboutPage.open();
	});

	it("should have a correct title on about page", async () => {
		await expect(browser).toHaveTitle("About Us | Coffee Recipes");
	});

	it("should display the main heading on about page", async () => {
		await expect(aboutPage.heading).toBeDisplayed();
		await expect(aboutPage.heading).toHaveText("Coffee Recipes Project");
	});

	it("should navigate to TypeScript website", async () => {
		const originalHandle = await browser.getWindowHandle();

		await aboutPage.clickTypescriptLink();

		await browser.waitUntil(
			async () => (await browser.getWindowHandles()).length === 2,
			{ timeoutMsg: "New tab with TypeScript website was not opened" },
		);

		const handles = await browser.getWindowHandles();
		const newHandle = handles.find((handle) => handle !== originalHandle);
		await browser.switchToWindow(newHandle);

		await expect(browser).toHaveUrl(
			expect.stringContaining("typescriptlang.org"),
		);

		await browser.closeWindow();
		await browser.switchToWindow(originalHandle);
	});
});
