<!-- [Cadence Suggestion] Type safety and logic issue in health check function. -->
<!-- Why: The function uses `any` for the parameter type, which reduces type safety. Additionally, the check `val == true` is a loose comparison that may lead to unintended behavior, especially with non-boolean values. For example, `val` could be a string or number, and the loose equality operator `==` might produce unexpected results. A strict comparison `val === true` is safer and more explicit. The use of `var` is also outdated and can lead to scoping issues; using `const` is preferred. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}