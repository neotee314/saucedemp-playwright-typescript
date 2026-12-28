import {test, expect} from "../../fixtures/hooks-fixture";
import loginTestData from "../../test-data/login-module.data.json";
import {LoginScenario} from "../../types/types";

const testSuite = loginTestData as Record<string, LoginScenario>;

test.use({
    storageState: {
        cookies: [],
        origins: []
    }
})

test.describe("TestSuite-001: Authentication & Login", {tag: ["@TS-001", "@login"]}, () => {

        for (const [scenarioId, scenario] of Object.entries(testSuite)) {

            test.describe(`Scenario-${scenarioId}: ${scenario.name}`, {tag: [`@${scenarioId}`, `@${scenario.name}`]}, () => {

                    for (const [testCaseId, testCase] of Object.entries(scenario.test_cases)) {

                        test(testCaseId, {tag: [`@${testCaseId}`]}, async ({openLoginPage, page, login}) => {

                                test.info().annotations.push(
                                    {
                                        type: "Test Suite",
                                        description: "TS-001-Authentication & Login"
                                    },
                                    {
                                        type: "Test Scenario",
                                        description: `${scenarioId}-${scenario.name}`
                                    },
                                    {
                                        type: "Test Case ID",
                                        description: testCaseId
                                    }
                                );

                                const username = testCase.username;
                                const password = testCase.password;
                                const credentials = {username, password};

                                if (testCase.expected == "success") {
                                    await test.step(`Submit valid login credentials (Username : ${username}, Password:****`, async () => {
                                        await login.login(credentials);

                                    })
                                    await test.step(
                                        "Verify successful login ", async () => {
                                            await expect(page).toHaveURL(/inventory/);
                                            await expect(page).toHaveTitle("Swag Labs");
                                        }
                                    );
                                }
                                if (testCase.expected == "failure") {
                                    await test.step(`Submit invalid login credentials (Username : ${username}, Password: ${password}`, async () => {
                                        await login.login(credentials);
                                    })
                                    await test.step("Verify login is rejected and an error message is displayed", async () => {
                                            await expect(login.errorMessage).toBeVisible();
                                        }
                                    );
                                }

                            }
                        );

                    }


                }
            );
        }
    }
);