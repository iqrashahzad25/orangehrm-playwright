import * as fs from 'fs';
import * as path from 'path';

/** Reads a JSON file from /test-data and returns it typed. */
export function loadData<T = any>(fileName: string): T {
  const file = path.resolve(__dirname, '..', 'test-data', fileName);
  return JSON.parse(fs.readFileSync(file, 'utf-8')) as T;
}
