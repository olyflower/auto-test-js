Feature: Page titles

	@pageTitles
	Scenario Outline: Display correct page title for <page> page
		Given I open the "<page>" page
		Then the page title should be "<title>"

		Examples:
			| page    | title                                                  |
			| home    | Coffee Recipes                                         |
			| about   | About Us \| Coffee Recipes                             |
			| recipes | Coffee Recipes – Brewing Guides & Step-by-Step Methods |