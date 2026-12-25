<!-- [Cadence Suggestion] The function `checkHealth` is expected in README context or a legacy utilities file, but `val == true` introduces a falsy risk if `val` is `1` (falsy in JS), or if `val` is a non-boolean truthy value. However, in strict typing context (TypeScript), `val` is `any`, and `== true` is a loose equality that triggers implicit type coercion, creating bugs when `val` is `1` (naturally expected to be `true` in health checks). The correct approach is to explicitly check `val === true` to prevent coercion. -->
<!-- Why: Using `== true` performs type coercion and can lead to unexpected truthy/falsy behavior. For example, if `val` is `1`, `val == true` returns `true`, which might not be intended. To avoid this, use strict equality `=== true` to ensure only a boolean `true` returns `true`. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}