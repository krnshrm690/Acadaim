import { describe, expect, it } from 'vitest';
import { createId, isValidId } from './id';

describe('createId', () => {
  it('creates a valid v4-shaped UUID', () => {
    expect(isValidId(createId())).toBe(true);
  });

  it('never returns the same id twice in a row', () => {
    expect(createId()).not.toBe(createId());
  });
});

describe('isValidId', () => {
  it('accepts a well-formed UUID regardless of case', () => {
    expect(isValidId('550e8400-e29b-41d4-a716-446655440000')).toBe(true);
    expect(isValidId('550E8400-E29B-41D4-A716-446655440000')).toBe(true);
  });

  it('rejects malformed input', () => {
    expect(isValidId('not-a-uuid')).toBe(false);
    expect(isValidId('550e8400-e29b-41d4-a716')).toBe(false);
    expect(isValidId('')).toBe(false);
  });
});
