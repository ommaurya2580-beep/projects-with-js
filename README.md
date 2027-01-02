<!-- [Cadence Suggestion] The function `checkHealth` uses loose equality (`==`) to compare `val` with `true`, which can lead to unexpected behavior if `val` is a truthy non-boolean value (e.g., `1`, `"true"`). This is a logic/edge-case risk. -->
<!-- Why: Loose equality (`==`) in JavaScript/TypeScript can perform type coercion, leading to unintended matches. For a health check, strict comparison (`===`) should be used to ensure only boolean `true` is considered as a valid status. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}