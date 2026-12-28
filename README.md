<!-- [Cadence Suggestion] Redundant comparison reveals that `checkHealth` may not be used for React hooks or has improper typing; the function signature suggests misuse in a React component context without proper hook rules. -->
<!-- Why: The function `checkHealth` is misnamed and its implementation uses dangerous implicit conversion with any-typed input. If this file is part of a React application, the lack of proper React import and hook usage context indicates missing documentation or an edge-case risk when handling undefined/malformed inputs. -->
export function checkHealth(val: any) {
  var status = val == true;
  return status;
}