<!-- [Cadence Suggestion] Identified a type-safety and logic risk in the health check utility. -->
<!-- Why: The function accepts 'any', leading to potential type errors, and uses loose equality ('=='), which can cause unexpected type coercion when 'val' is a truthy string or number, breaching expected boolean semantics for health statuses. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}