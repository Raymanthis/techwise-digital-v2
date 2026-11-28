import 'server-only'

import type { CookieCopy } from '@/components/chrome/CookieConsent'
import type { NewsletterCopy } from '@/components/chrome/NewsletterForm'
import type { SiteCopy } from '@/payload-types'

import { label } from './copy'

type Maybe = string | null | undefined
const clean = <T extends Record<string, Maybe>>(o: T): { [K in keyof T]?: string } =>
  Object.fromEntries(Object.entries(o).flatMap(([k, v]) => (label(v) ? [[k, v as string]] : []))) as { [K in keyof T]?: string }

/** Site copy → the cookie notice's words. The storage keys are fixed; a category without a title is left out. */
export function cookieCopy(sc: SiteCopy): CookieCopy {
  const p = sc.cookiePrefs ?? {}
  const cats = [
    { key: 'necessary', locked: true, group: p.necessary },
    { key: 'analytics', group: p.analytics },
    { key: 'media', group: p.media },
    { key: 'marketing', group: p.marketing },
  ]
  return {
    notice: clean({ title: sc.cookieNotice?.title, body: sc.cookieNotice?.body, accept: sc.cookieNotice?.accept, reject: sc.cookieNotice?.reject, choose: sc.cookieNotice?.choose }),
    prefs: {
      ...clean({ title: p.title, alwaysOn: p.alwaysOn, rejectAll: p.rejectAll, save: p.save, acceptAll: p.acceptAll, close: p.close }),
      categories: cats.flatMap(({ key, locked, group }) =>
        label(group?.title) ? [{ key, title: group!.title!, ...(label(group?.line) ? { line: group!.line! } : {}), ...(locked ? { locked } : {}) }] : [],
      ),
    },
  }
}

export function newsletterCopy(sc: SiteCopy): NewsletterCopy {
  const n = sc.newsletter ?? {}
  return clean({ emailLabel: n.emailLabel, placeholder: n.placeholder, button: n.button, consent: n.consent, privacyLabel: n.privacyLabel, privacyHref: n.privacyHref, success: n.success })
}
