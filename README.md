# Sauce Demo Login Automation

## Project Overview
Optional Task 6 of the Shramii QA and Testing Assignment.

## Tools Used
- Playwright
- JavaScript
- VS Code
- Git and GitHub

## Automated Test Results

| Test Case | Scenario | Result |
|---|---|---|
| ATC-01 | Valid login and session persistence | PASS |
| ATC-02 | Locked account and unauthorized access | PASS |
| ATC-03 | Invalid password and successful recovery | PASS |

## Testing Approach
- Positive and negative testing
- Session persistence validation
- Unauthorized access validation
- Error recovery testing
- Reusable functions and assertions
- Independent browser sessions
- HTML reporting

## Execution Commands

npm install
npx playwright install chromium
npx playwright test --headed
npx playwright show-report

## Execution Summary
- Total: 3
- Passed: 3
- Failed: 0
- Pass rate: 100%

## AI Usage
ChatGPT assisted with test scenario design, script development
and documentation. I executed the tests and verified the results.

## Scope
Testing was performed on the Sauce Demo practice website only.

