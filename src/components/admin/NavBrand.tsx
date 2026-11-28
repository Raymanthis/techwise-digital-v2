import type { ServerProps } from 'payload'

import { BrandLockup } from './BrandLockup'

/** `admin.components.beforeNavLinks`: the TechWise lock-up at the head of the sidebar, linking to the dashboard. */
export default function NavBrand({ payload }: ServerProps) {
  return (
    <a className="tw-nav-brand" href={payload.config.routes.admin}>
      <BrandLockup tone="dark" size={28} />
      <span className="tw-sr">Dashboard</span>
    </a>
  )
}
