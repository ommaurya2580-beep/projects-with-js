<!-- [Cadence Suggestion] Type mismatch between `README.md` and code snippet -->
<!-- Why: The file to inspect is `README.md`, but the provided code is a TypeScript function, which is inappropriate for a markdown documentation file. This results in broken documentation and potential build errors if treated as code by mistake. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}