<!-- [Cadence Suggestion] The `checkHealth` function violates TypeScript best practices by accepting a generic `any` type, potentially leading to unexpected behavior if non-boolean values are passed. Additionally, the README.md file lacks documentation for this function, causing a missing documentation issue. -->
<!-- Why: Using `any` type in TypeScript reduces type safety. A more specific union type like `boolean | string | number` or a proper type guard should be used to enforce expected input. The absence of this function in the README indicates missing documentation. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}