const BasePage = require("./base.page");

class RecipesPage extends BasePage {
	async open() {
		await super.open("/recipes");
	}

	get heading() {
		return $("h1");
	}
}

module.exports = RecipesPage;
