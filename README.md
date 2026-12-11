<!-- [Cadence Suggestion] Fix health check logic and TypeScript types for strict boolean evaluation in README snippet -->
<!-- Why: The original function uses loose equality (== true) which is an anti-pattern and bug-prone. It also uses 'var' instead of 'const' and 'any' instead of a properly typed boolean or unknown type. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}