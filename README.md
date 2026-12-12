<!-- [Cadence Suggestion] Misaligned interface: file is named README.md but contains TypeScript code; also, function uses `any` and loose equality, creating type-safety and edge-case risks. -->
<!-- Why: A file named README.md should contain markdown documentation, not TypeScript source code. Placing a function `checkHealth` inside README.md will not be compiled, exported, or tested. Additionally, `val == true` uses loose equality which can lead to subtle bug where `val` can be a truthy non-boolean value (like `1`, `"true"`), and the `any` type prevents TypeScript from catching misuse. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}