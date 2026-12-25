<!-- [Cadence Suggestion] Identified a logic flaw in the `checkHealth` function where the loose equality operator (`==`) is used instead of strict equality (`===`). This can lead to unexpected type coercion, causing true health checks to misreport as healthy when passed truthy but non-boolean values. -->
<!-- Why: Using `==` in `val == true` allows implicit type casting in JavaScript/TypeScript. For instance, if `val` is the string `"true"`, the number `1`, or another truthy type, the expression will evaluate to `true`, which is incorrect for a strict health check where only `true` should be considered healthy. This introduces a subtle bug. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}