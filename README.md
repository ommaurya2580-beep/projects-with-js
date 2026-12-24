<!-- [Cadence Suggestion] Removed strict code maintaining logic from a Markdown file, identified as misplaced code containing type-safety and truthiness logic risks. -->
<!-- Why: The file 'README.md' contains executable code (`checkHealth`) which is inappropriate for documentation. Additionally, the code uses `any` type and `==` loose equality, which are anti-patterns in strict codebases. It should be removed from README and moved to a `.ts`/`.js` file. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}