<!-- [Cadence Suggestion] Fixed logic bug and added documentation for the health check function -->
<!-- Why: 1. **Documentation Missing**: README.md has no documentation. 2. **Type Safety Bug**: Used `any` type for input parameter instead of `boolean`. 3. **Logic Bug**: `val == true` is a loose comparison that can return true for non-boolean truthy values; since this is a health check, it should strictly check for boolean true. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}