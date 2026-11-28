import { Funnel_Display, Funnel_Sans, Mona_Sans } from 'next/font/google'

/** Headings. Variable 300–800. */
export const funnelDisplay = Funnel_Display({ subsets: ['latin'], variable: '--font-funnel-display', display: 'swap' })
/** Body, labels, controls. Variable 300–800. */
export const funnelSans = Funnel_Sans({ subsets: ['latin'], variable: '--font-funnel-sans', display: 'swap' })
/** G2 option for headings (switch on /styleguide). Not loaded on the public site unless chosen. */
export const monaSans = Mona_Sans({ subsets: ['latin'], variable: '--font-mona', display: 'swap', axes: ['wdth'], preload: false })

export const fontVariables = `${funnelDisplay.variable} ${funnelSans.variable} ${monaSans.variable}`
