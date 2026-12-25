<!-- [Cadence Suggestion] The `checkHealth` function is in `README.md` context, indicating missing documentation for a utility function, and it uses `val == true` which is type-unsafe and could lead to unexpected behavior with falsy values other than `false`. -->
<!-- Why: Using `==` with `true` is a type-unsafe comparison that may not behave as expected for complex inputs. This is a critical missing documentation and type safety issue for a utility function that is likely intended to verify healthiness of a value. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}