<!-- [Cadence Suggestion] The provided code snippet is not valid Markdown; it appears to be a TypeScript implementation mistakenly labeled as 'README.md', causing unnecessary script execution in the documentation file. -->
<!-- Why: The 'checkHealth' function is defined and exported in the source file; this is inappropriate and should be moved to a `.ts` file (e.g., `src/utils/health.ts`). -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}