//  Function  runTests
function runTests() {
    switch (testType) {
        case "smoke":
            console.log("Running Smoke Tests...");
            break;

        case "sanity":
            console.log("Running Sanity Tests...");
            break;

        case "regression":
            console.log("Running Regression Tests...");
            break;

        default:
            console.log("Unknown test type. Running Smoke Tests by default...");
    }
}

let testType="sanity"
runTests();

