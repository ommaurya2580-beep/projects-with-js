<!-- [Cadence Suggestion] The function uses a strict equality check that will not handle string or numeric inputs correctly, leading to a potential logic bug. The code also does not have any documentation or type constraint. -->
<!-- Why: Using `val == true` will coerce `val` to a boolean, but it treats any truthy value as `true`, which may be an unintended behavior. The function should be more strict about expecting a boolean. Additionally, it relies on the `any` type without enforcing the correct input, which can lead to runtime errors or unintended behavior in production. No JSDoc or proper type constraints exist, making it less maintainable. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}