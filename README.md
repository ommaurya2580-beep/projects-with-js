<!-- [Cadence Suggestion] checkHealth is not strictly checking for true, which could lead to unintended behavior with truthy values like '1', 'true', or non-booleans. -->
<!-- Why: Using '== true' allows non-boolean values such as 1 or 'true' to be interpreted as true, which is a risk for unintended behavior. Strict equality '=== true' should be used to ensure only the boolean true passes. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}