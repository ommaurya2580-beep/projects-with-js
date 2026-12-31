<!-- [Cadence Suggestion] Identified a bug in the health check function where 'val == true' is incorrect and misleading for type checking, leading to potential logical errors. -->
<!-- Why: The function 'checkHealth' uses 'val == true', which is a loose equality check. This is problematic for several reasons: 1) It does not properly validate the type of the input, as 'val' can be of any type ('any'). 2) It can lead to unexpected results, for example, 'checkHealth("true")' would return 'true' due to type coercion, which is not the intended behavior. 3) The variable 'status' is redundant and adds unnecessary complexity. The function should strictly check for the boolean 'true' using '===', and the variable 'status' should be removed. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}