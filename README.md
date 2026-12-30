<!-- [Cadence Suggestion] The function `checkHealth` lacks strict type checking, potentially leading to unexpected behavior with falsy values that are not strictly boolean. -->
<!-- Why: The current implementation uses the loose equality operator `==` to compare `val` with `true`. However, in JavaScript/TypeScript, this allows implicit type coercion. For instance, `val == true` will return `true` for values like `1` or `'true'`, which may not be intended. Additionally, the function does not explicitly check for boolean types, which could lead to unforeseen issues in edge cases where strict type adherence is necessary. This can introduce subtle bugs in health checks if non-boolean values are passed. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}