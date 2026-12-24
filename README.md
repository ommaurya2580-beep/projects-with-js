<!-- [Cadence Suggestion] The function `checkHealth` uses loose equality (`==`) to compare against `true`, or more accurately, coerces `val` to a boolean, which introduces logical bugs. This behavior is fragile and misleading. -->
<!-- Why: Using loose equality in `checkHealth` (e.g., `val == true`) fails for string values like `'true'`, non-empty strings, non-zero numbers, and potentially objects, leading to unexpected `true` results. This is a logic/edge-case risk. The function should strictly check for boolean `true` or accept a boolean value. Additionally, this function is documented in a 'React' context (per the prompt constraints) but React typically expects health checks to be explicit booleans or handled through proper state/props, not with type-juggling. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}