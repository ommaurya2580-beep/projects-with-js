<!-- [Cadence Suggestion] Fix health check logic and replace loose equality with strict boolean comparison for any types -->
<!-- Why: The provided code uses loose equality (==) which can lead to unexpected type coercion bugs, and the input parameter is typed as 'any' without robust handling. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}