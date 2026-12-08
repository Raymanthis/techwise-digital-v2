'use client'

import { useEffect } from 'react'

import { ActionLink } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Tag'

/**
 * 500 inside the site chrome (PRD §6.14): a short message, a way to try again and a way back in, set like the 404.
 * An error boundary runs in the browser and cannot read the CMS, so its few words live here; phone and email are
 * in the footer below it.
 */
export default function ServerError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="surface-paper">
      <div className="wrap section min-h-[60svh] grid content-center">
        <Eyebrow>Error 500</Eyebrow>
        <h1 className="mt-5 text-h1 max-w-[16ch]">Something went wrong on our side.</h1>
        <p className="mt-5 text-lead muted max-w-[46ch]">Please try again in a moment. If it keeps happening, call or email us using the details below and we will help.</p>
        <ul className="mt-10 grid gap-3 sm:flex sm:flex-wrap sm:gap-x-8">
          <li>
            <button type="button" onClick={reset} className="btn btn--primary">
              <span>Try again</span>
            </button>
          </li>
          <li className="self-center">
            <ActionLink href="/">Go to the home page</ActionLink>
          </li>
        </ul>
      </div>
    </section>
  )
}
