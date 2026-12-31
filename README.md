<!-- [Cadence Suggestion] No explicit bug found, but there is a potential logic vulnerability in health-check function. -->
<!-- Why: Using `val == true` implicitly coerces values to a boolean before comparing. This could unexpectedly pass non-boolean values (e.g., empty strings, objects) as valid healthstatuses, risking false positives in health checks. Explicit truthiness checks would be safer. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}