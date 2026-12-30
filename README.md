<!-- [Cadence Suggestion] The checkHealth function performs a loose equality comparison which converts any value to boolean, causing it to return true for non-boolean truthy values like 1, "hello", {}, [] and such, which should be considered invalid/missing health status; also, the code is not in JavaScript/TypeScript but in Markdown, so it's not executable. -->
<!-- Why: Using `val == true` with loose equality (==) applies type coercion, converting `val` to a boolean. For example, `checkHealth(1)` returns true, `checkHealth("x")` returns true, `checkHealth({})` returns true, etc. The intended behavior (checking if val is true) would be better expressed as `val === true`. Additionally, the code is not actual code — it's embedded in a README.md file and is not executable. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}