<!-- [Cadence Suggestion] Fix code mismatch in documentation regarding checkHealth function -->
<!-- Why: The README.md documents a TypeScript utility function 'checkHealth(val: any)' which uses loose equality (== true) and 'var', which can lead to type coercion bugs and scoping issues. Additionally, the provided code snippet does not match standard production TypeScript best practices. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}