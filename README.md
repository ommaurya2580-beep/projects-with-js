<!-- [Cadence Suggestion] Fix loose equality operator and TypeScript any type in health check utility -->
<!-- Why: The use of loose equality (== true) is a logic and edge-case risk in JavaScript/TypeScript as it leads to type coercion issues (e.g., truthy values). Additionally, using 'any' type defeats TypeScript's type safety. The input should strictly be a boolean. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}