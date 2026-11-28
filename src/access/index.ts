import type { Access, FieldAccess } from 'payload'

type WithRoles = { roles?: string[] | null } | null | undefined

export const hasAdminRole = (user: WithRoles): boolean => Boolean(user?.roles?.includes('admin'))

export const isAdmin: Access = ({ req: { user } }) => hasAdminRole(user as WithRoles)

export const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false
  if (hasAdminRole(user as WithRoles)) return true
  return { id: { equals: user.id } }
}

export const isAdminField: FieldAccess = ({ req: { user } }) => hasAdminRole(user as WithRoles)

export const isSignedIn: Access = ({ req: { user } }) => Boolean(user)
