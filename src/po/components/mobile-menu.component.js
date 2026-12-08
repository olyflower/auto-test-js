class MobileMenuComponent {
	get menuButton() {
		return $("[aria-label='Toggle menu']");
	}

	get menu() {
		return $("[class*='MobMenu-module'][class*='__menu']");
	}

	get aboutLink() {
		return this.menu.$("a=About");
	}

	async open() {
		await this.menuButton.click();
	}
}

module.exports = MobileMenuComponent;
