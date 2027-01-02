<!-- [Cadence Suggestion] Fix strict equality check and improve documentation for boolean health validation -->
<!-- Why: Using loose equality (== true) is an antipattern, and the provided code snippet does not match a Markdown README file, risking incorrect type coercion and lack of documentation. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}