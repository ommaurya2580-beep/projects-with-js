<!-- [Cadence Suggestion] Fix health check logic and add TypeScript type safety -->
<!-- Why: The function uses loose equality (`== true`) which can lead to unexpected type coercion bugs, and uses `any` instead of a strict boolean or unknown type. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}