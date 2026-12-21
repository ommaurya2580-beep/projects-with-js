<!-- [Cadence Suggestion] Loose equality check in checkHealth function -->
<!-- Why: The function uses loose equality (==) which can lead to unexpected results due to type coercion. For example, 'true' (string), 1, or other truthy values would equal true with loose equality. This is a logic bug that could cause incorrect health status readings. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}