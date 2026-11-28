import 'server-only'

import { getPayload, type Payload } from 'payload'

import config from '../../payload.config'

let cached: Promise<Payload> | undefined

/** One Payload instance per server process. A failed start is not cached, so the next call tries again. */
export function getCms(): Promise<Payload> {
  if (!cached) {
    cached = getPayload({ config }).catch((error: unknown) => {
      cached = undefined
      throw error
    })
  }
  return cached
}
