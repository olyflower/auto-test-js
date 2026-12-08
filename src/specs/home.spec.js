const HomePage = require("../po/pages/home.page");
const homePage = new HomePage();

describe("Home page", () => {
	beforeEach(async () => {
		await homePage.open();
	});

	it("should have a correct title on home page", async () => {
		await expect(browser).toHaveTitle("Coffee Recipes");
	});

	it("should display the main heading", async () => {
		await expect(homePage.heading).toBeDisplayed();
		await expect(homePage.heading).toHaveText(
			"Welcome to the world of coffee flavors!",
		);
	});

	it("should follow from home page to recipes on button Explore recipes", async () => {
		await homePage.clickExploreRecipes();
		await expect(browser).toHaveUrl(expect.stringContaining("/recipes"));
	});

	it("should change theme dark/light", async () => {
		const html = homePage.html;

		await expect(html).toHaveAttribute(
			"data-theme",
			expect.stringMatching(/^(dark|light)$/),
		);

		const initialTheme = await html.getAttribute("data-theme");

		await homePage.toggleTheme();

		const expectedTheme = initialTheme === "dark" ? "light" : "dark";

		await expect(html).toHaveAttribute("data-theme", expectedTheme);
	});
});

describe("Mobile navigation", () => {
	beforeEach(async () => {
		await browser.setWindowSize(375, 1125);
		await homePage.open();
	});

	afterEach(async () => {
		await browser.setWindowSize(1280, 800);
	});

	it("should display the burger menu button on mobile", async () => {
		await expect(homePage.menuButton).toBeDisplayed();
	});

	it("should open mobile menu on burger click", async () => {
		await homePage.clickMenuButton();
		await expect(homePage.mobileMenuElement).toBeDisplayed();
		await expect(homePage.aboutLink).toBeDisplayed();
	});
});
