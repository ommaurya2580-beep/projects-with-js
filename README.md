<!-- [Cadence Suggestion] The code provided does not match the filename 'README.md', which is a Markdown documentation file. Therefore, the code should not exist in this file. Additionally, the function `checkHealth` has a logical issue: using `val == true` performs loose comparison, which can lead to unexpected results (e.g., `val = 1` would return `true`). -->
<!-- Why: The file 'README.md' is intended for documentation, not executable TypeScript/JavaScript code. Storing code in a documentation file is a serious repository hygiene issue. Furthermore, the function uses loose equality (`==`) instead of strict equality (`===`), which could cause subtle bugs. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}