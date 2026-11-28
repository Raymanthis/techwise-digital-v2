import type { Metadata } from 'next'
import React from 'react'

import { PRE_PAINT_SCRIPT } from '@/components/chrome/prepaint'
import { SiteChrome } from '@/components/chrome/SiteChrome'
import { getSeoDefaults } from '@/lib/cms'
import { fontVariables } from '@/lib/fonts'

import './styles.css'

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoDefaults()
  const siteName = seo.siteName || undefined
  return {
    title: { default: siteName ?? '', template: seo.titleTemplate || '%s' },
    ...(seo.defaultDescription ? { description: seo.defaultDescription } : {}),
    ...(siteName ? { applicationName: siteName, openGraph: { siteName } } : {}),
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={fontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Before first paint: first-load screen, loader opt-out, motion and scroll restoration. */}
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
      </head>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  )
}
