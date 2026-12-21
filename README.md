<!-- [Cadence Suggestion] README.md contains the wrong type: it should contain markdown documentation, not a TypeScript function -->
<!-- Why: The repository file "README.md" is expected to contain human-readable documentation in Markdown format, not executable TypeScript code. Placing a TypeScript function in README.md is a documentation and repository hygiene bug that breaks documentation generation tools and misleads contributors. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}