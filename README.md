<!-- [Cadence Suggestion] Loose equality and lack of type validation in health check function -->
<!-- Why: The function uses loose equality (==) which can lead to unexpected type coercion behavior. For example, in JavaScript, false == 0 evaluates to true, which is not the intended behavior for a health check. Also, the parameter is typed as any, which allows any value to be passed in, and the function does not handle cases where val is undefined or null. The correct approach would be to use strict equality (===) and ensure the function is robust against undefined or null inputs. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}