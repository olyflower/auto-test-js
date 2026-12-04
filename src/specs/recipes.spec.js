describe("Recipe page", () => {
	it("should have a correct title on recipes page", async () => {
		await browser.url("/recipes");

		await expect(browser).toHaveTitle(
			"Coffee Recipes – Brewing Guides & Step-by-Step Methods",
		);
	});

	it("should display the main heading", async () => {
		await browser.url("/recipes");

		const heading = await $("h1");

		await expect(heading).toBeDisplayed();
		await expect(heading).toHaveText("Coffee recipes");
	});
});
