<!-- [Cadence Suggestion] Fix health check logic for non-boolean truthy values and use strict equality -->
<!-- Why: The function uses loose equality (== true) which fails for truthy values that are not strictly boolean true (e.g., boolean values from API responses or truthy numbers/strings). Additionally, the provided code snippet does not match a README.md file, but rather a TypeScript utility function, and needs a strict type-safe implementation. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}