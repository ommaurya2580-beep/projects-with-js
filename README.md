<!-- [Cadence Suggestion] checkHealth function incorrectly compares value to true using loose equality and returns an unused variable; simplifies to strict equality and direct return. -->
<!-- Why: Using loose equality can cause unexpected results and the extra variable adds unnecessary complexity. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}