<!-- [Cadence Suggestion] README.md content does not match the actual code file -->
<!-- Why: The file is named README.md, which is typically a markdown documentation file, but it contains TypeScript code. This creates a mismatch and likely causes confusion or build errors. Additionally, the function uses strict comparison `== true`, which could have edge-case issues with truthy/falsy type coercion. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}