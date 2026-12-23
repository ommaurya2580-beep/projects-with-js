<!-- [Cadence Suggestion] Fix loose equality risk and strict typing in checkHealth -->
<!-- Why: The use of loose equality `==` with `true` is error-prone and violates strict typing guidelines. Replacing with `===` and typing the argument as boolean improves robustness and adheres to best practices. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}