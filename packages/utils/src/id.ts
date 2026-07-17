import { randomUUID } from 'node:crypto';

export function createId(): string {
  return randomUUID();
}

export function isValidId(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}
