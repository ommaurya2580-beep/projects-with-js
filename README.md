<!-- [Cadence Suggestion] Logic and type-safety risk in health check function -->
<!-- Why: 1. **Logic Risk**: `val == true` performs loose equality. If `val` is a truthy string (e.g., "healthy") or number (e.g., 1), it returns `false`, which is logically incorrect for a health check that should likely interpret any non-falsy/non-error state as healthy. 2. **Type Safety**: `val: any` bypasses TypeScript safety. 3. **Documentation**: No documentation clarifies expected input types (boolean, string, object with status). -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}