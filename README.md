<!-- [Cadence Suggestion] Fix loose equality check and add TypeScript types to checkHealth function -->
<!-- Why: The function uses loose equality (== true) which can lead to unexpected type coercion issues, and uses 'any' instead of explicit boolean typing. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}