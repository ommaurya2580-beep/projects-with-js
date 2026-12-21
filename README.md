<!-- [Cadence Suggestion] Using loose equality `==` instead of strict equality `===` introduces risk of unexpected type coercion. Additionally, the function signature uses `any`, which is unsafe and lacks documentation for expected inputs. -->
<!-- Why: The line `var status = val == true;` uses loose equality (`==`), which can lead to unintended type coercion (e.g., `1 == true` evaluates to `false`, but `true == '1'` is `true`). In a health check context, strict equality (`===`) is required to ensure only the boolean `true` is considered healthy. Furthermore, the lack of JSDoc and the use of `any` type reduce code clarity and safety. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}