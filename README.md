<!-- [Cadence Suggestion] The function uses loose equality (==) instead of strict equality (===), which can lead to unexpected type coercion issues and harder-to-debug logic errors. -->
<!-- Why: Using '==' allows type coercion, so inputs like 'true' (a string) or 1 (a number) would be treated as truthy, which might not be the intended behavior. This reduces code reliability and can obscure bugs in larger applications. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}