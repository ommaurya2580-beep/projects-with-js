<!-- [Cadence Suggestion] Function checkHealth incorrectly coerces val in an unsafe way for non-boolean values, treating numbers and strings as boolean based on truthiness rather than strict equality, leading to incorrect validations. -->
<!-- Why: Using 'val == true' relies on type coercion which treats non-zero numbers and non-empty strings as 'true', causing false positives in health checks where only explicit booleans should be accepted. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}