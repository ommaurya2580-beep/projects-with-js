<!-- [Cadence Suggestion] The main README file is outdated/missing, and the actual code file (health-check function) has minor issues such as using 'var' instead of 'const' and lacking clear documentation. -->
<!-- Why: In fullstack repositories, a missing or outdated README is a critical maintenance risk. Additionally, using 'var' instead of 'const' is a code quality issue in modern JavaScript/TypeScript, and the function lacks JSDoc documentation, making it harder to maintain and understand. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}