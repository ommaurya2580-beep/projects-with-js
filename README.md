<!-- [Cadence Suggestion] README.md or source documentation exposes a function with loose type checking that can produce `TypeError` for null/undefined or unintentional truthiness for strings/numbers. -->
<!-- Why: Using `val == true` is a logical bug because of type coercion: if `val` is the string `"true"` or the number `1`, it will be incorrectly treated as healthy. Conversely, strict equality or a boolean guard is required to ensure only actual boolean `true` values are considered healthy, preventing edge-case failures. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}