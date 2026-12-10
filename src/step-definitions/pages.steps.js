const { Given } = require("@wdio/cucumber-framework");

const HomePage = require("../po/pages/home.page");
const AboutPage = require("../po/pages/about.page");
const RecipesPage = require("../po/pages/recipes.page");

const pages = {
	home: new HomePage(),
	about: new AboutPage(),
	recipes: new RecipesPage(),
};

Given("I open the {string} page", async function (pageName) {
	const page = pages[pageName];

	if (!page) {
		throw new Error(`Unknown page: ${pageName}`);
	}

	this.page = page;
	await page.open();
});
