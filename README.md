<!-- [Cadence Suggestion] Fix loose equality check and add type safety in health check utility -->
<!-- Why: The use of loose equality (== true) is a logic and type-safety risk, as it coerces truthy values (like 1, 'true', or objects) to true unexpectedly. It should be strictly typed and compared. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}