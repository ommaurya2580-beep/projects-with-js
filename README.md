<!-- [Cadence Suggestion] Document the health check function or replace the mock README content with appropriate TypeScript documentation. -->
<!-- Why: The provided code snippet does not match a standard README.md file, representing an undocumented utility function `checkHealth` using loose type checking (`any`) and loose equality (`== true`), which poses a code quality risk. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}