<!-- [Cadence Suggestion] README.md contains code snippet with type coercion issue -->
<!-- Why: The code uses loose equality (==) which can lead to unexpected behavior with falsy truthy values. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}