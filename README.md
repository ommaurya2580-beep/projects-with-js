<!-- [Cadence Suggestion] The code uses loose equality (==) to compare 'val' with 'true', which can lead to unexpected behavior. Additionally, the function lacks proper type safety, as 'val' is defined as 'any', and there is no guard against undefined/null values. -->
<!-- Why: Using loose equality (==) can cause unintended type coercion. For example, if 'val' is a truthy non-boolean value (e.g., 1, 'true', or an object), 'val == true' will return 'false', which might not be the intended behavior. Additionally, the use of 'any' for the parameter type bypasses TypeScript's type checking, reducing code safety. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}