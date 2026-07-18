import { beforeEach, describe, expect, it } from 'vitest';
import { readJSON, removeJSON, writeJSON } from './localStorageJSON';

beforeEach(() => {
  window.localStorage.clear();
});

describe('readJSON / writeJSON / removeJSON', () => {
  it('returns null when nothing has been saved', () => {
    expect(readJSON('missing-key')).toBeNull();
  });

  it('round-trips an object', () => {
    writeJSON('some-key', { a: 1, b: 'two' });
    expect(readJSON('some-key')).toEqual({ a: 1, b: 'two' });
  });

  it('round-trips an array', () => {
    writeJSON('array-key', [1, 2, 3]);
    expect(readJSON('array-key')).toEqual([1, 2, 3]);
  });

  it('removeJSON clears a saved value', () => {
    writeJSON('to-remove', { x: true });
    removeJSON('to-remove');
    expect(readJSON('to-remove')).toBeNull();
  });

  it('returns null for malformed JSON instead of throwing', () => {
    window.localStorage.setItem('bad-json', '{not valid json');
    expect(readJSON('bad-json')).toBeNull();
  });
});
