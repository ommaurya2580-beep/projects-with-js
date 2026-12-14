<!-- [Cadence Suggestion] The function `checkHealth` misuses loose equality to determine a boolean status, which can lead to unexpected behavior when `val` is not strictly `true`. -->
<!-- Why: Using `val == true` coerces `val` to a boolean, which may not be the intended behavior. For example, `checkHealth(1)` would return `true`, which is likely not desired. Additionally, the function name and implementation suggest it should check for a strict boolean `true`. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}