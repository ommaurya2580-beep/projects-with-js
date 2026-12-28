<!-- [Cadence Suggestion] Fix loose equality check and overly broad type in health check function -->
<!-- Why: The function uses loose equality (== true) which can lead to unexpected type coercion issues, and uses 'any' which bypasses TypeScript's type safety. Furthermore, the provided code snippet does not match a README.md file format, indicating it likely belongs in a TypeScript utility module. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}