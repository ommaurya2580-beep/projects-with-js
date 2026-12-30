<!-- [Cadence Suggestion] Fix health check logic and TypeScript types for strict boolean evaluation -->
<!-- Why: Using loose equality (== true) is an anti-pattern and bug risk when checking truthy or arbitrary values. It should be replaced with strict boolean casting (Boolean(val) or !!val) and proper TypeScript typing. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}