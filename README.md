<!-- [Cadence Suggestion] Using loose equality in a type-unsafe manner -->
<!-- Why: The function uses loose equality (==), which can lead to unexpected type coercion. For example, checkHealth(1) would return true, which might not be intended. Strict equality (===) ensures only the boolean true is considered. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}