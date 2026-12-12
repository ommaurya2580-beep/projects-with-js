<!-- [Cadence Suggestion] The function `checkHealth` contains a type safety issue and a logic flaw. It uses `any` for the input parameter, which bypasses TypeScript's type checking. Additionally, the comparison `val == true` uses loose equality, which can lead to unexpected behavior if `val` is a truthy value that is not strictly `true` (e.g., `1`, `'true'`). This can result in incorrect health status reporting. -->
<!-- Why: Using `any` for the input parameter reduces type safety. The loose equality comparison `val == true` can incorrectly interpret truthy values as `true`, leading to false positives in health checks. For example, if `val` is `1` or `'true'`, `val == true` will evaluate to `true`, which may not be the intended behavior. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}