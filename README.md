<!-- [Cadence Suggestion] Function `checkHealth` uses loose equality (`==`) instead of strict equality (`===`) and incorrectly evaluates boolean status. -->
<!-- Why: Using `==` may lead to unexpected behavior due to type coercion. For example, if `val` is a truthy non-boolean value like `1` or a non-empty string, `val == true` will incorrectly return `true`. The function should explicitly check if `val` is strictly `true` using `===`. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}