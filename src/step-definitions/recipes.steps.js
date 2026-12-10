const { Given, When, Then } = require("@wdio/cucumber-framework");
const RecipesPage = require("../po/pages/recipes.page");

const recipesPage = new RecipesPage();

Given("I am on the recipes page", async function () {
	this.page = recipesPage
	await recipesPage.open();
});

