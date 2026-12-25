<!-- [Cadence Suggestion] Identified logic flaw in `checkHealth` function which incorrectly evaluates health status due to loose equality comparison. -->
<!-- Why: Using `val == true` in TypeScript/JavaScript is risky and incorrect for health checks. It triggers type coercion, meaning non-boolean truthy values (like non-empty strings or numbers) will also evaluate to true, leading to inaccurate health status reporting. Additionally, the use of `var` instead of `const` or `let` and the lack of proper typing (`val: any`) contribute to potential maintenance and security risks in a fullstack environment. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}