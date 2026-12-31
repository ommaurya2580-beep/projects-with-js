<!-- [Cadence Suggestion] Type safety and logic error in health check -->
<!-- Why: The code uses loose equality comparison (`==`) with `any` type, which can lead to unexpected behavior if `val` is a truthy non-boolean value (e.g., `1`, `'true'`). Additionally, the function name `checkHealth` suggests it might be used in a broader context where input validation is expected. The use of `any` type is not recommended in TypeScript. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}