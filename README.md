<!-- [Cadence Suggestion] Fix health check function logic and type safety in TypeScript. -->
<!-- Why: The original function uses loose equality (`== true`) which can lead to unexpected type coercion, and accepts `any` instead of a properly typed boolean or unknown value. Since the README example is presented as TypeScript code, it should be robust and type-safe. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}