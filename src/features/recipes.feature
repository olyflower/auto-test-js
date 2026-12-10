Feature: Recipes page

	Background:
		Given I am on the recipes page

	@smoke
	Scenario: Display correct page title
		Then the page title should be "Coffee Recipes – Brewing Guides & Step-by-Step Methods"

	@smoke
	Scenario: Display recipes page heading
		Then I should see the main heading
		And the main heading should have text "Coffee recipes"
