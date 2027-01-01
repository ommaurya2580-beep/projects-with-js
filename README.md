<!-- [Cadence Suggestion] `checkHealth` compares the input to `true` using loose equality, which incorrectly returns `false` for truthy non‑boolean values (e.g., `'true'`, `1`, or arrays). It also uses a mutable `var`. -->
<!-- Why: A health check should consider any truthy value as healthy. Using `== true` forces a strict boolean comparison, leading to false negatives and making the function fragile. Replacing it with a simple truthy check and a `const` declaration improves correctness and readability. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}