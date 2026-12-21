<!-- [Cadence Suggestion] Bug in checkHealth: uses loose equality -->
<!-- Why: Using == causes type coercion; strict equality is needed for boolean check -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}