<!-- [Cadence Suggestion] Type mismatch and loose equality in checkHealth function -->
<!-- Why: The function accepts 'val: any' and uses '== true', which is loosely typed and can lead to unexpected behavior with truthy values (e.g., '1', '1', or non-empty strings) instead of strictly checking for boolean true. Additionally, the use of 'var' instead of 'const' and lack of strict TypeScript return typing are issues. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}