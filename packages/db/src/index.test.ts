import { describe, expect, it } from 'vitest';
import { prisma, Role, UserStatus } from './index';

/**
 * PrismaClient is lazy — constructing it doesn't open a connection, so
 * these run with no Postgres available (see vitest.config.ts). They guard
 * the parts of this package that would otherwise fail silently: the
 * singleton pattern and the generated model/enum surface actually matching
 * schema.prisma.
 */
describe('prisma client singleton', () => {
  it('reuses the same client instance across repeated imports', async () => {
    const again = await import('./index');
    expect(again.prisma).toBe(prisma);
  });

  it('exposes a delegate for every identity-phase model', () => {
    expect(prisma.account).toBeDefined();
    expect(prisma.user).toBeDefined();
    expect(prisma.tutorProfile).toBeDefined();
    expect(prisma.student).toBeDefined();
  });
});

describe('generated enums', () => {
  it('Role matches the permissions-matrix roles', () => {
    expect(Role).toEqual({ student: 'student', parent: 'parent', teacher: 'teacher', admin: 'admin' });
  });

  it('UserStatus matches the documented lifecycle states', () => {
    expect(UserStatus).toEqual({ active: 'active', suspended: 'suspended', deleted: 'deleted' });
  });
});
