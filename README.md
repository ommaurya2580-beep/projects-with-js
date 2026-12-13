<!-- [Cadence Suggestion] checkHealth incorrectly treats non-boolean truthy values (e.g., 1, 'yes') as false. -->
<!-- Why: The expression `val == true` relies on loose equality. For non-boolean truthy values like numbers or strings, `val == true` evaluates to false, leading to incorrect health status reporting. This is a logic/edge-case bug. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}