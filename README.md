<!-- [Cadence Suggestion] Boolean coercion logic for health check -->
<!-- Why: The health check function uses loose equality (`==`) to determine a boolean health status. This introduces a minor logic risk if the input is expected to be strictly boolean. Using strict equality (`===`) is a safer and standard practice for boolean comparison, avoiding unexpected type coercion behavior in edge cases. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}