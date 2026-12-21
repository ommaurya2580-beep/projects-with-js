<!-- [Cadence Suggestion] Type safety and logic flaw in health check function -->
<!-- Why: Using `val == true` allows for loose type coercion (e.g., `val == true` will be true for `val = 'true'` or `val = 1`), which is error-prone and defeats the purpose of a strict health check. Additionally, the function lacks proper TypeScript typing and documentation. The use of `var` instead of `const` is also a minor code quality issue. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}