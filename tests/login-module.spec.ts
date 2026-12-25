import {test, expect} from "../fixtures/hooks-fixture";
import loginTestData from "../test-data/login-module-data.json";
import {LoginScenario} from "../types/types";


const scenarios = loginTestData as Record<string, LoginScenario>;

test.describe("TS-001: Authentication & Login", {
    tag: ["@TS-001", "@login"]
}, () => {

    for (const [scenarioId, scenario] of Object.entries(scenarios)) {

        test.describe(`${scenarioId}: ${scenario.name}`, {
            tag: [`@${scenarioId}`]
        }, () => {

            for (const [testCaseId, credentials] of Object.entries(scenario.testCases)) {

                test(testCaseId, {
                    tag: [`@${testCaseId}`]
                }, async ({openLoginPage, page, login}) => {

                    test.info().annotations.push(
                        {type: "Test Suite ID", description: "TS-001"},
                        {type: "Test Scenario ID", description: scenarioId},
                        {type: "Test Case ID", description: testCaseId}
                    );

                    // Arrange
                    void openLoginPage;

                    // Act
                    await login.login(credentials);

                    // Assert
                    if (credentials.expected === "success") {
                        await expect(page).toHaveURL(/inventory/);
                        await expect(page).toHaveTitle("Swag Labs");
                    } else {
                        await expect(login.errorMessage).toBeVisible();
                    }
                });
            }
        });
    }
});
