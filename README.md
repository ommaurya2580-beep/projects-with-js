<!-- [Cadence Suggestion] Documentation and TypeScript safety issue in health check function. -->
<!-- Why: The function accepts `any` type, relies on the error-prone loose equality operator `==`, and lacks documentation in the README.md context. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}