<!-- [Cadence Suggestion] Type safety issue: `val` parameter is typed as `any`, allowing unsafe type coercion; also, strict equality (`===`) is not used, which may introduce unexpected truthy/falsy behavior. -->
<!-- Why: Using `val == true` allows type coercion in JavaScript/TypeScript (e.g., `"true" == true` is `false`, but `1 == true` is `true`). This can lead to unexpected behavior. Additionally, using `any` bypasses TypeScript's type checking. The function should use strict equality and enforce proper typing. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}