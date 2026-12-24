<!-- [Cadence Suggestion] Fix health check function logic and type safety in TypeScript -->
<!-- Why: The provided code uses loose equality (== true) which can lead to unexpected type coercion and edge cases. Furthermore, using 'any' bypasses TypeScript's type safety, and the file context mentions a markdown file while the code is TypeScript, suggesting an integration or snippet documentation issue. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}