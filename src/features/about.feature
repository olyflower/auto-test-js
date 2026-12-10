Feature: About page

	Background:
		Given I am on the about page

	@smoke
	Scenario: Display correct page title
		Then the page title should be "About Us | Coffee Recipes"

	@smoke
	Scenario: Display about page heading
		Then I should see the main heading
		And the main heading should have text "Coffee Recipes Project"

	@navigation
	Scenario: Navigate to TypeScript website
		When I click the TypeScript link
		Then the TypeScript website should open in a new tab