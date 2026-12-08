const BasePage = require("./base.page");
const MobileMenuComponent = require("../components/mobile-menu.component");

class HomePage extends BasePage {
	constructor() {
		super();
		this.mobileMenu = new MobileMenuComponent();
	}
	async open() {
		await super.open("/");
	}

	get html() {
		return $("html");
	}

	get heading() {
		return $("h1");
	}

	get exploreRecipesLink() {
		return $("//a[normalize-space()='Explore Recipes']");
	}

	get themeButton() {
		return $("[aria-label='Toggle Theme']");
	}

	get menuButton() {
		return this.mobileMenu.menuButton;
	}

	get mobileMenuElement() {
		return this.mobileMenu.menu;
	}

	get aboutLink() {
		return this.mobileMenu.aboutLink;
	}

	async clickExploreRecipes() {
		await this.exploreRecipesLink.click();
	}

	async clickMenuButton() {
		await this.mobileMenu.open();
	}

	async toggleTheme() {
		await this.themeButton.click();
	}
}

module.exports = HomePage;
