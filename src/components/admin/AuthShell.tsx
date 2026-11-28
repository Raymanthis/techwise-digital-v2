import type { ReactNode } from 'react'

import { BrandLockup } from './BrandLockup'

/**
 * `admin.components.providers`: renders the photo panel the auth screens sit beside. Payload's login, forgot-password,
 * reset-password, create-first-user and logout views all use its minimal template, and only `beforeLogin` reaches the
 * first of them, so the panel lives here and custom.scss shows it only while a `.template-minimal` view is on screen.
 * No client JavaScript: the layout persists across admin navigations and CSS `:has()` does the switching.
 */
export default function AuthShell({ children }: { children?: ReactNode }) {
  return (
    <>
      <aside className="tw-auth-art" aria-label="TechWise Digital content management">
        <div className="tw-auth-art__photo" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element -- static art behind the admin sign-in; next/image adds nothing here */}
          <img src="/images/styleguide/hero.webp" alt="" loading="lazy" decoding="async" />
        </div>
        <div className="tw-auth-art__logo">
          <BrandLockup tone="dark" size={36} />
        </div>
        <div className="tw-auth-art__copy">
          <p className="tw-auth-art__title">Keep TechWise up to date.</p>
          <p className="tw-auth-art__lede">Pages, services, courses and bookings — all in one place.</p>
          <p className="tw-auth-art__caption">TechWise Digital · Content management</p>
        </div>
      </aside>
      {children}
    </>
  )
}
