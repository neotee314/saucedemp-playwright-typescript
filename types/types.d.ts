export type Credentials = {
    username: string;
    password: string;
}

export type LoginTestCase = {
    username: string;
    password: string;
    expected: "success" | "failure";
};

export type LoginScenario = {
    name: string;
    test_cases: Record<string, LoginTestCase>;
};