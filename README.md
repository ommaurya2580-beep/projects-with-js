<!-- [Cadence Suggestion] Bug: Incorrect logical check for health status. -->
<!-- Why: The expression `val == true` uses loose equality which will return `false` for truthy values other than the boolean `true` (e.g., numbers, non-empty strings). This is a logic error for a utility meant to check boolean health states. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}