<!-- [Cadence Suggestion] The checkHealth function incorrect uses loose equality operator, causing unexpected type coercion and potential bugs. -->
<!-- Why: Using 'val == true' allows strings like 'true' and numbers like 1 to be considered true, leading to unintended health status values in the fullstack application. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}