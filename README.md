<!-- [Cadence Suggestion] Fix loose equality comparison and non-standard TypeScript code in README.md -->
<!-- Why: The provided code snippet uses loose equality (`== true`), which can cause unexpected boolean coercions for truthy values, and relies on outdated `var` declarations. Furthermore, the repository's README should not contain raw uncompiled or invalid TypeScript snippets without proper context. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}