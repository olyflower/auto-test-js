const { After } = require("@wdio/cucumber-framework");
const { existsSync, mkdirSync } = require("fs");

After(async function (scenario) {
	if (scenario.result.status === "FAILED") {
		const dirPath = "./artifacts/screenshots/";

		if (!existsSync(dirPath)) {
			mkdirSync(dirPath, { recursive: true });
		}

		const browserName = browser.capabilities.browserName;
		const safeTitle = scenario.pickle.name.replace(/\W+/g, "_");
		const filename = `${browserName}_${safeTitle}_${Date.now()}.png`;

		await browser.saveScreenshot(`${dirPath}${filename}`);
	}
});
