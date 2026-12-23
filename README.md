<!-- [Cadence Suggestion] Refactor the health check function to use strict equality and modern syntax. -->
<!-- Why: The original implementation used `var` and loose equality `==`, which can incorrectly treat non‑boolean truthy values (e.g., 1, 'true') as healthy. Using `===` and `const` ensures the function only returns `true` for a literal `true` value and follows current best practices. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}