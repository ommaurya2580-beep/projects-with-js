<!-- [Cadence Suggestion] Inconsistent type safety in README.md code snippet: checkHealth accepts any-typed input, which can cause unexpected behavior for non-boolean values (truthy/falsy coercion). -->
<!-- Why: Using val == true allows implicit type coercion (e.g., 'true' === true evaluates to false, but 1 == true is true). This can create confusion in edge cases. The function should explicitly expect and document boolean input, or perform a stricter check like typeof val === 'boolean' && val. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}