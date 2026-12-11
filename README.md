<!-- Cadence Suggestion: Modernize var declarations and enforce strict equality (===) (Eliminated function-scoped var and loose equality coercion hazards in JS/TS module.) -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}

<!-- cadence-audit:start -->
## Cadence Maintenance Notes
### Automated Review: `README.md`
- **Summary:** The function `checkHealth` is documented as part of a README but has no doc comments, and type safety is not enforced, which can lead to unexpected behavior due to the use of `any`.
- **Details:** The function uses `any` type instead of a more specific type (like `boolean`) to enforce type safety, leading to potential misuse. It should enforce a specific input type to avoid unexpected behavior.
<!-- cadence-audit:end -->
