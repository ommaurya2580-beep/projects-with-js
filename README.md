<!-- [Cadence Suggestion] Fix loose boolean equality and add missing type safety in health check utility -->
<!-- Why: Using loose equality (`== true`) can lead to unexpected type coercion bugs where truthy values (like non-empty strings or numbers) incorrectly evaluate to false if they do not strictly match boolean true, or behave unexpectedly. Furthermore, the parameter type `any` lacks strict typing. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}