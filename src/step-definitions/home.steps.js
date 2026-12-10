const { Given, When, Then } = require("@wdio/cucumber-framework");
const HomePage = require("../po/pages/home.page");

const homePage = new HomePage();

let initialTheme;
let html;

Given("I am on the home page", async function () {
	this.page = homePage;
	await homePage.open();
});

When("I click the Explore recipes button", async () => {
	await homePage.clickExploreRecipes();
});

Then("I should be redirected to the recipes page", async () => {
	await expect(browser).toHaveUrl(expect.stringContaining("/recipes"));
});

When("I toggle the theme", async () => {
	html = homePage.html;

	await expect(html).toHaveAttribute(
		"data-theme",
		expect.stringMatching(/^(dark|light)$/),
	);

	initialTheme = await html.getAttribute("data-theme");

	await homePage.toggleTheme();
});

Then("the theme should change", async () => {
	const expectedTheme = initialTheme === "dark" ? "light" : "dark";

	await expect(html).toHaveAttribute("data-theme", expectedTheme);
});

Given("the viewport width is {int}", async (width) => {
	await browser.setWindowSize(width, 800);
});

When("I click the mobile menu button", async () => {
	await homePage.clickMenuButton();
});

Then("the mobile menu button should be displayed", async () => {
	await expect(homePage.menuButton).toBeDisplayed();
});

Then("the mobile menu should be displayed", async () => {
	await expect(homePage.mobileMenuElement).toBeDisplayed();
});

Then("the About link should be visible", async () => {
	await expect(homePage.aboutLink).toBeDisplayed();
});
