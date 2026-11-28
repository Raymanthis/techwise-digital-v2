import type { Access, FieldAccess } from 'payload'

export type Role = 'admin' | 'editor' | 'training-manager'

type WithRoles = { roles?: string[] | null } | null | undefined

export const hasRole = (user: unknown, ...roles: Role[]): boolean => {
  const userRoles = (user as WithRoles)?.roles
  if (!userRoles) return false
  return roles.some((role) => userRoles.includes(role))
}

export const hasAdminRole = (user: unknown): boolean => hasRole(user, 'admin')

export const isStaff = (user: unknown): boolean => hasRole(user, 'admin', 'editor', 'training-manager')

// Collection-level access
export const staffOnly: Access = ({ req: { user } }) => isStaff(user)
export const adminOnly: Access = ({ req: { user } }) => hasRole(user, 'admin')
export const contentEditors: Access = ({ req: { user } }) => hasRole(user, 'admin', 'editor')
export const trainingStaff: Access = ({ req: { user } }) => hasRole(user, 'admin', 'training-manager')
export const contentOrTraining: Access = ({ req: { user } }) =>
  hasRole(user, 'admin', 'editor', 'training-manager')

/** Admins see everyone; other signed-in staff see only themselves. */
export const adminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false
  if (hasRole(user, 'admin')) return true
  return { id: { equals: user.id } }
}

// Field-level access
export const staffOnlyField: FieldAccess = ({ req: { user } }) => isStaff(user)
export const adminOnlyField: FieldAccess = ({ req: { user } }) => hasRole(user, 'admin')
export const contentEditorsField: FieldAccess = ({ req: { user } }) => hasRole(user, 'admin', 'editor')
export const trainingStaffField: FieldAccess = ({ req: { user } }) =>
  hasRole(user, 'admin', 'training-manager')
