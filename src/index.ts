/**
 * Checks if the provided value indicates a healthy status.
 * A value is considered healthy if it is strictly `true`.
 * 
 * @param val - The value to check for health status.
 * @returns A boolean indicating whether the value represents a healthy status.
 */
export function checkHealth(val: unknown): boolean {
  const status = val === true;
  return status;
}