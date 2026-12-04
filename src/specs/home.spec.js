describe("Home page", () => {
	it("should have a correct title on home page", async () => {
		await browser.url("/");

		await expect(browser).toHaveTitle("Coffee Recipes");
	});

	it("should display the main heading", async () => {
		await browser.url("/");

		const heading = await $("h1");

		await expect(heading).toBeDisplayed();
		await expect(heading).toHaveText(
			"Welcome to the world of coffee flavors!",
		);
	});

	it("should follow from home page to recipes on button Explore recipes", async () => {
		await browser.url("/");

		const button = await $("//a[normalize-space()='Explore Recipes']");

		await button.click();

		await expect(browser).toHaveUrl(expect.stringContaining("/recipes"));
	});

	it("should change theme dark/light", async () => {
		await browser.url("/");

		const html = await $("html");
		const themeButton = await $("[aria-label='Toggle Theme']");

		await expect(html).toHaveAttribute(
			"data-theme",
			expect.stringMatching(/^(dark|light)$/),
		);
		const initialTheme = await html.getAttribute("data-theme");

		await themeButton.click();

		const expectedTheme = initialTheme === "dark" ? "light" : "dark";
		await expect(html).toHaveAttribute("data-theme", expectedTheme);
	});
});

describe("Mobile navigation", () => {
	beforeEach(async () => {
		await browser.setWindowSize(375, 1125);
		await browser.url("/");
	});

	afterEach(async () => {
		await browser.setWindowSize(1280, 800);
	});

	it("should display the burger menu button on mobile", async () => {
		const menuButton = await $("[aria-label='Toggle menu']");

		await expect(menuButton).toBeDisplayed();
	});

	it("should open mobile menu on burger click", async () => {
		const menuButton = await $("[aria-label='Toggle menu']");
		await menuButton.click();

		const mobileMenu = await $(
			"[class*='MobMenu-module'][class*='__menu']",
		);
		await expect(mobileMenu).toBeDisplayed();
		await expect(mobileMenu.$("a=About")).toBeDisplayed();
	});
});
