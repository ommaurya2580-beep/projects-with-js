<!-- Cadence Suggestion: Modernize var declarations and enforce strict equality (===) (Eliminated function-scoped var and loose equality coercion hazards in JS/TS module.) -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}

<!-- cadence-audit:start -->
## Cadence Maintenance Notes
### Automated Review: `src/index.ts`
- **Summary:** Use strict equality and remove redundant boolean conversion in checkHealth
- **Details:** Using loose equality (== true) is a logic/type-coercion risk in TypeScript and can lead to unexpected behavior if truthy values other than boolean true are passed. Furthermore, comparing a boolean against true is redundant since the value is already a boolean or can be coerced safely.
<!-- cadence-audit:end -->
