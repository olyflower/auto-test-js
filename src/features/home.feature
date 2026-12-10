Feature: Home page

	Background:
		Given I am on the home page

	@smoke
	Scenario: Display correct page title
		Then the page title should be "Coffee Recipes"

	@smoke
	Scenario: Display home page heading
		Then I should see the main heading
		And the main heading should have text "Welcome to the world of coffee flavors!"

	@navigation
	Scenario: Navigate to recipes page
		When I click the Explore recipes button
		Then I should be redirected to the recipes page

	@theme
	Scenario: Change theme
		When I toggle the theme
		Then the theme should change

	@mobile
	Scenario Outline: Display mobile menu button
		Given the viewport width is <width>
		Then the mobile menu button should be displayed

		Examples:
			| width |
			| 375   |
			| 390   |

	@mobile
	Scenario: Open mobile menu
		Given the viewport width is 375
		When I click the mobile menu button
		Then the mobile menu should be displayed
		And the About link should be visible