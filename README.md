<!-- [Cadence Suggestion] checkHealth incorrectly casts any value to boolean using loose equality, e.g., non-empty strings or objects become truthy and are interpreted as true, leading to false positives. -->
<!-- Why: Using `val == true` applies loose type coercion, so values like "false", 1, or {} will be compared as true, incorrectly marking the system as healthy when it isn't. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}