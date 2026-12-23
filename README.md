<!-- [Cadence Suggestion] Type coercion issue in `checkHealth` function -->
<!-- Why: The use of `==` instead of `===` leads to unintended type coercion. For example, `val == true` will return `true` for numeric `1`, which is not desired in a strict type-check context. If the intent is to strictly accept only boolean `true`, strict equality should be used. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}