<!-- [Cadence Suggestion] README.md contains a minimal TypeScript function `checkHealth` that is described but not fully documented regarding its behavior, edge cases, or intended usage. -->
<!-- Why: The file only contains a bare function without any context, usage examples, or documentation explaining what constitutes a 'healthy' state, which could lead to misuse or confusion in a fullstack repository. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}