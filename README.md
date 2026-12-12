<!-- [Cadence Suggestion] Fix health check logic and TypeScript types for strict boolean evaluation -->
<!-- Why: The function uses loose equality (== true), which is a code smell and prone to edge-case bugs with truthy values. Additionally, using 'any' bypasses TypeScript's type safety, and using 'var' introduces function-scoping issues. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}