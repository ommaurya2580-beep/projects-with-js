<!-- [Cadence Suggestion] Incorrect README content and language mismatch with codebase implementation -->
<!-- Why: The file contains Markdown/documentation content about a TypeScript function 'checkHealth', but the actual codebase provides the TypeScript function itself instead of a README document. Furthermore, using loose equality (== true) is an anti-pattern when compared to strict boolean checks. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}