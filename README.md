<!-- [Cadence Suggestion] Fix health check logic and TypeScript types in README code snippet -->
<!-- Why: The original function uses loose equality (`== true`) which is an anti-pattern and prone to truthy/falsy coercion bugs. Additionally, using `any` and `var` goes against strict codebase standards. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}