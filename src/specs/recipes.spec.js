const RecipesPage = require("../po/pages/recipes.page");
const recipesPage = new RecipesPage();

describe("Recipe page", () => {
	beforeEach(async () => {
		await recipesPage.open();
	});

	it("should have a correct title on recipes page", async () => {
		await expect(browser).toHaveTitle(
			"Coffee Recipes – Brewing Guides & Step-by-Step Methods",
		);
	});

	it("should display the main heading", async () => {
		await expect(recipesPage.heading).toBeDisplayed();
		await expect(recipesPage.heading).toHaveText("Coffee recipes");
	});
});
