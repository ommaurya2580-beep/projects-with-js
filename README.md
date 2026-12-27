<!-- [Cadence Suggestion] Fix loose boolean coercion and non-standard TypeScript types in health check utility -->
<!-- Why: The function uses '==' for boolean comparison which can lead to unexpected type coercion (e.g., 'val == 1' evaluates to true). Additionally, using 'any' bypasses TypeScript's type safety, and the README context contained raw TypeScript code instead of Markdown documentation. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}