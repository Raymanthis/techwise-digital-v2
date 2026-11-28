import { LogoMark } from '../brand/Logo'

/**
 * The horizontal TechWise lock-up for the admin. The site's `Logo` leans on Tailwind utilities, which the admin does
 * not load, so the admin lays the same mark and wordmark out with its own classes (custom.scss, `.tw-lockup`).
 */
export function BrandLockup({ tone = 'light', size = 32 }: { tone?: 'light' | 'dark'; size?: number }) {
  return (
    <span className={`tw-lockup tw-lockup--${tone}`} style={{ ['--tw-lockup-size' as string]: `${size}px` }} role="img" aria-label="TechWise Digital">
      <LogoMark size={size} onDark={tone === 'dark'} />
      <span className="tw-lockup__word" aria-hidden>
        <span className="tw-lockup__main">TechWise</span>
        <span className="tw-lockup__sub"> Digital</span>
      </span>
    </span>
  )
}
