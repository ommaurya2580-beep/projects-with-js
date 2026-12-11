<!-- [Cadence Suggestion] Fix health check logic and TypeScript types for boolean validation -->
<!-- Why: The provided function uses loose equality (`== true`) which can lead to unexpected type coercion issues and lacks explicit typing, accepting `any`. Although the user asked to inspect 'README.md', the provided code block defines `checkHealth`. We will fix the implementation to strictly check for boolean truthiness or return the boolean value safely. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}