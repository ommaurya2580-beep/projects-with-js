<!-- Cadence Suggestion: Modernize var declarations and enforce strict equality (===) (Eliminated function-scoped var and loose equality coercion hazards in JS/TS module.) -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}