<!-- [Cadence Suggestion] Implement type-safe boolean health check instead of loose equality -->
<!-- Why: The original implementation uses loose equality (`== true`), which is prone to edge cases with truthy values (e.g., `1`, `'true'`, `{}`), violating strict type safety practices. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}