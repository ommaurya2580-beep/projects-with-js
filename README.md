<!-- [Cadence Suggestion] Function uses loose equality check leading to unintended type coercion. -->
<!-- Why: The function currently uses the loose equality operator (= =), which can cause unexpected type coercion. For example, the string "true" will be evaluated as true, but the number 1 will also be considered true. This introduces edge-case risks and inconsistent behavior compared to strict boolean checks. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}