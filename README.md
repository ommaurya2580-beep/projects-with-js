<!-- [Cadence Suggestion] Type safety and logic flaw: Using strict equality `==` with boolean `true` after accepting `any` could introduce subtle bugs if `val` is a truthy non-boolean (e.g., string or number). -->
<!-- Why: The `checkHealth` function uses `val == true` to determine status, which can produce incorrect results for truthy non-boolean values. Adding strict boolean validation ensures only boolean `true` returns `true`, preventing edge-case logic errors and improving clarity. Casting the val parameter to `unknown` and using `typeof` ensures safe type checking. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}