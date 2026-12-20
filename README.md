<!-- [Cadence Suggestion] Fix loose equality check and overly broad type in health check utility -->
<!-- Why: The function uses loose equality (`== true`), which can cause unexpected coercion bugs with truthy values (e.g., numbers like `1`, non-empty strings, or objects). Furthermore, accepting `any` reduces type safety. It should be refactored to use strict equality or boolean coercion against boolean inputs. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}