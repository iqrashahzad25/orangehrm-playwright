import { test } from '@playwright/test';

/** Short numeric suffix so records created on the shared demo site are unique. */
export function uniqueSuffix(): string {
  return Date.now().toString().slice(-7);
}

/**
 * Stores what actually happened in the test. The Excel reporter writes this
 * text into the "Actual Result" column.
 */
export function recordActual(message: string): void {
  test.info().annotations.push({ type: 'actual', description: message });
}
