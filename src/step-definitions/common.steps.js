const { Then } = require("@wdio/cucumber-framework");

Then("the page title should be {string}", async function (title) {
	await expect(browser).toHaveTitle(title);
});

Then("I should see the main heading", async function () {
	await expect(this.page.heading).toBeDisplayed();
});

Then(
	"the main heading should have text {string}",
	async function (headingText) {
		await expect(this.page.heading).toHaveText(headingText);
	},
);
