<!-- [Cadence Suggestion] Fix TypeScript logic error and unsafe loose equality in health check function. -->
<!-- Why: The usage of the loose equality operator (==) in `val == true` is incorrect for general boolean logic and susceptible to type coercion errors. It should use strict equality (===) to ensure only the primitive boolean `true` returns `true`. Additionally, the parameter should be strongly typed as `boolean` instead of `any` to improve safety. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}