import type { Metadata } from 'next'
import React from 'react'

import { fontVariables } from '@/lib/fonts'

import './styles.css'

export const metadata: Metadata = {
  title: { default: 'TechWise Digital', template: '%s — TechWise Digital' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={fontVariables} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  )
}
