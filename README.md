<!-- [Cadence Suggestion] checkHealth incorrectly compares val to true using ==, leading to unexpected false positives/negatives; it should simply return boolean coercion. -->
<!-- Why: Using '==' against true only accepts true or values coercing to true, but it may behave unexpectedly for non-boolean types. The intended behavior likely is to treat any truthy value as healthy. Also var is outdated. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}