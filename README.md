<!-- [Cadence Suggestion] Bug found in 'README.md': The 'checkHealth' function uses loose equality ('==') with 'true', which can lead to unexpected truthy values (e.g., '1', 'true' string) passing as healthy. It should use strict equality ('===') to ensure only literal 'true' is considered healthy. -->
<!-- Why: Using 'val == true' introduces type coercion bugs. For instance, string 'true', number 1, or non-empty strings will pass as true, which may not be intended for a health check. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}