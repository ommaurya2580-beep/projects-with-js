<!-- [Cadence Suggestion] Fix health check logic and add TypeScript type safety -->
<!-- Why: The function uses loose equality (`== true`) which can lead to unexpected type coercion and edge cases. Additionally, the parameter is typed as `any` instead of boolean, reducing type safety. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}