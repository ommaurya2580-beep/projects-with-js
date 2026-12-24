<!-- [Cadence Suggestion] Type safety and logic risk in health check -->
<!-- Why: The use of `any` and `==` introduces potential type coercion issues and lacks type safety. Additionally, the health check only performs a strict boolean check, which may not represent actual service health in a fullstack context. Consider a more robust approach with proper typing and validation. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}