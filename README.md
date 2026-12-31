<!-- [Cadence Suggestion] Fix health check logic for truthy values and improve type safety. -->
<!-- Why: The original function uses loose equality (`== true`), which fails for truthy values like `1`, 'true', or objects. It should check for truthiness directly or enforce boolean typing. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}