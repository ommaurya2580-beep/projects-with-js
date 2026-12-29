<!-- [Cadence Suggestion] checkHealth function uses loose equality (==) causing potential type coercion bugs and lacks JSDoc documentation -->
<!-- Why: Using loose equality (val == true) in TypeScript can lead to unintended type coercion. For example, '1' == true evaluates to true, but '0' == true evaluates to false, while '0' is a valid falsy boolean value in many contexts. Strict equality (===) should be used for explicit boolean checks. Additionally, the function lacks JSDoc documentation for its types and behavior. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}