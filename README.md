<!-- [Cadence Suggestion] checkHealth function uses loose equality comparison with boolean true, leading to type coercion issues and potential unexpected behavior for non-boolean truthy values. -->
<!-- Why: The function checks `val == true`, which uses loose equality. This coerces any truthy value (non-empty string, non-zero number) to true, causing false positives in health checks. For example, `checkHealth('active')` returns true even though it's not a boolean. Strict equality `===` is required for proper type checking and to ensure only explicit `true` values pass the health check. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}