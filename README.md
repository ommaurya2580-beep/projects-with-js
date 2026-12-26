<!-- [Cadence Suggestion] Document the checkHealth utility function implementation in README.md -->
<!-- Why: The repository lacks documentation for core utility functions like checkHealth, which poses a documentation risk for code maintainability. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}