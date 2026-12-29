<!-- [Cadence Suggestion] README.md documents a `checkHealth` function using loose comparison and implicit boolean logic that misrepresents backend health status semantics, causing false positives for truthy non-boolean values. -->
<!-- Why: The code snippet in the README uses `val == true` which is truthy for any non-falsy value (e.g., `"200"`, `1`), but health checks require strict boolean or specific string evaluation. This edge case risk leads to incorrect health reporting if the API returns truthy non-boolean values instead of strict booleans or expected strings. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}