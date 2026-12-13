<!-- [Cadence Suggestion] Fix loose boolean equality and unsafe any typing in health check function -->
<!-- Why: Using loose equality (== true) can lead to unexpected type coercion and edge cases (e.g., truthy values like 1 or 'true'). Additionally, using 'any' bypasses TypeScript's type safety, and the provided README.md content did not match the actual snippet provided in the context, but the codebase function itself contains a logic risk. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}