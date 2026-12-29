<!-- [Cadence Suggestion] Loose type comparison in `checkHealth` can lead to unexpected true values for truthy non-boolean inputs. -->
<!-- Why: The use of `val == true` instead of `val === true` allows coercion, so inputs like `1`, `"true"`, or empty objects may be treated as `true` unintentionally. Use strict equality for precise boolean checks. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}