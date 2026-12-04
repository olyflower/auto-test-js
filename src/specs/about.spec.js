describe("About page", () => {
	it("should have a correct title on about page", async () => {
		await browser.url("/about");

		await expect(browser).toHaveTitle("About Us | Coffee Recipes");
	});

	it("should display the main heading on about page", async () => {
		await browser.url("/about");

		const heading = await $("h1");

		await expect(heading).toBeDisplayed();
		await expect(heading).toHaveText("Coffee Recipes Project");
	});

	it("should navigate to TypeScript website", async () => {
		await browser.url("/about");

		const originalHandle = await browser.getWindowHandle();
		const typescriptLink = await $(
			"a[href='https://www.typescriptlang.org/']",
		);

		await typescriptLink.click();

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
