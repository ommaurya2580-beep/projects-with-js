<!-- [Cadence Suggestion] The checkHealth function strictly checks for boolean true, which may incorrectly evaluate non-boolean truthy values as false. Additionally, the use of == instead of === can lead to type-coercion issues. The function should be more robust by validating that the input is a boolean and comparing explicitly using === for strict equality. -->
<!-- Why: The function uses loose equality (==) which can cause unexpected type coercion, and it does not robustly handle edge cases where val might be missing or not a boolean, leading to potential logic errors in health checks. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}