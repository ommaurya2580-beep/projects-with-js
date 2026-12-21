<!-- [Cadence Suggestion] Usage of loose equality (`==`) in `checkHealth` may cause unexpected type coercion, leading to potential bugs. -->
<!-- Why: Using the `==` operator can lead to unintended type coercion. To maintain strict and predictable behavior, the strict equality operator (`===`) should be used. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}