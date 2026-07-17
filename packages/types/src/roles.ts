import { z } from 'zod';

/** Permissions matrix — Engineering Architecture §7 */
export const Role = {
  STUDENT: 'student',
  PARENT: 'parent',
  TEACHER: 'teacher',
  ADMIN: 'admin',
} as const;

export type Role = (typeof Role)[keyof typeof Role];

export const RoleSchema = z.enum(['student', 'parent', 'teacher', 'admin']);

export interface SessionClaims {
  userId: string;
  accountId: string;
  role: Role;
}
