<!-- [Cadence Suggestion] Loose equality check against boolean true in checkHealth function -->
<!-- Why: Using == instead of === allows truthy but non-boolean values (e.g., 1, 'true') to be considered valid, which can lead to unexpected behavior. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}