/**
 * Simulates network latency by waiting for a given number of milliseconds.
 * Used in mock services to create realistic async behavior.
 */
export const delay = (ms: number = 300): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));
