<!-- [Cadence Suggestion] Fix health check logic bug and document return type -->
<!-- Why: The function uses loose equality (==) which can lead to unexpected type coercion and edge-case risks with truthy values, and the provided code actually represents a TypeScript function rather than a markdown README, requiring correction to robust strict equality (===). -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}