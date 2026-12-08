const BasePage = require("./base.page");

class AboutPage extends BasePage {
	async open() {
		await super.open("/about");
	}

	get heading() {
		return $("h1");
	}

	get typescriptLink() {
		return $("a[href='https://www.typescriptlang.org/']");
	}

	async clickTypescriptLink() {
		await this.typescriptLink.click();
	}
}

module.exports = AboutPage;
