import { describe, expect, it } from 'vitest';
import { err, ok } from './result';
import { ErrorCode } from './errors';

describe('ok', () => {
  it('wraps data in a discriminated success result', () => {
    const result = ok({ id: '1' });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data).toEqual({ id: '1' });
    }
  });
});

describe('err', () => {
  it('wraps an error in a discriminated failure result', () => {
    const result = err({ code: ErrorCode.NOT_FOUND, message: 'Booking not found' });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.code).toBe('NOT_FOUND');
      expect(result.error.message).toBe('Booking not found');
    }
  });

  it('carries optional field-level errors', () => {
    const result = err({
      code: ErrorCode.VALIDATION_FAILED,
      message: 'Invalid input',
      fields: { email: ['Enter a valid email address.'] },
    });
    expect(!result.ok && result.error.fields?.email).toEqual(['Enter a valid email address.']);
  });
});
