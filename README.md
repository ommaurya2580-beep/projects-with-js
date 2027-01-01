<!-- [Cadence Suggestion] Bug found in health check function -->
<!-- Why: The checkHealth function uses loose equality operator (==) instead of strict equality (===) to compare against boolean true. This leads to incorrect type coercion (e.g., 'true', 1, '1' will all evaluate to true), introducing edge-case bugs and inconsistent behavior. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}