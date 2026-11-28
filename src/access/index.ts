import type { Access } from 'payload'

import { adminOnly, adminOnlyField, adminOrSelf } from './roles'

export * from './roles'

// Backwards-compatible aliases.
export const isAdmin: Access = adminOnly
export const isAdminOrSelf: Access = adminOrSelf
export const isAdminField = adminOnlyField

export const isSignedIn: Access = ({ req: { user } }) => Boolean(user)
