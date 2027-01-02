<!-- [Cadence Suggestion] The function 'checkHealth' contains a bug due to loose equality check and works on undefined 'val'. -->
<!-- Why: The function 'checkHealth' uses a loose equality check '==' and a loose truthy check which can cause unexpected behavior. For instance, val == true would also be true for 1 instead of strictly true. Additionally, the function is undefined and the parameter 'val' could be undefined, leading to undefined.status error. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}