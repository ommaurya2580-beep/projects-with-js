<!-- [Cadence Suggestion] Usage of loose equality comparison for boolean check -->
<!-- Why: The checkHealth function uses loose equality (==) instead of strict equality (===) when checking if val is true. This can lead to unintended true results for truthy values like 1 or "yes". It should use strict equality to ensure only true values pass the check. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}