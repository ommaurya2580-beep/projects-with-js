<!-- [Cadence Suggestion] checkHealth uses loose equality and an unnecessary variable -->
<!-- Why: Using == can incorrectly treat truthy values (e.g., 1, "true") as healthy; should use strict equality and remove the extra variable -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}