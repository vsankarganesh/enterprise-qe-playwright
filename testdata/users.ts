export const users = [
    {
    testName: "Valid Login",
    username: "standard_user",
    password: "secret_sauce",
    expectedURL: "/inventory.html"
    },

    {
    testName: "Locked User Login",
    username: "locked_out_user",
    password: "secret_sauce",
    expectedURL: "/"
    }
]