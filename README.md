<!-- [Cadence Suggestion] The function `checkHealth` is exported from a TypeScript file but the project is a README.md, indicating a mismatch or misplaced code. Additionally, the function uses `any` type and loose equality (`==`), which is a type safety and logic risk. -->
<!-- Why: The code is not appropriate for a README.md file. If this is meant to be a utility function, it should be in a .ts file. Furthermore, using `any` and `==` contradicts strict TypeScript practices. The function name `checkHealth` is vague, and the logic `val == true` may produce unexpected results for truthy values like `1` or `{}` due to loose equality. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}