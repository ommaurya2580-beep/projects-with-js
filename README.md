<!-- [Cadence Suggestion] Fix code snippet in README.md to accurately reflect TypeScript boolean evaluation -->
<!-- Why: The provided code snippet uses loose equality (`val == true`) which introduces logic risks with truthy values, and the repository file contains a TypeScript/JavaScript code snippet instead of standard markdown documentation. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}