import type { Payload } from 'payload'

import { seedHash } from './hash'

/** A document that is edited in the CMS this long after it was seeded counts as "edited". */
export const EDIT_GRACE_MS = 5000

export type Ref = { collection: string; keys: string[]; many: boolean }

export const refOne = (collection: string, key: string): Ref => ({ collection, keys: [key], many: false })
export const refMany = (collection: string, keys: string[]): Ref => ({ collection, keys, many: true })

/** A reference placed inside nested data (an array row, a group). It becomes the target's id when written. */
export type RefToken = { $ref: string; collection: string }
export const token = (collection: string, key: string): RefToken => ({ $ref: key, collection })
const isToken = (value: unknown): value is RefToken =>
  Boolean(value) && typeof value === 'object' && typeof (value as RefToken).$ref === 'string' && typeof (value as RefToken).collection === 'string'

export type SeedDoc = {
  /** Stable identity: `service:<slug>`, `session:<course>:<iso>` and so on. Stored as `seedKey`. */
  key: string
  /** Everything except relationships, as plain JSON. */
  data: Record<string, unknown>
  /** Relationship fields, by the seed keys of what they point at. */
  refs?: Record<string, Ref>
  /** Seed as a draft instead of publishing (collections with drafts only). The default is published. */
  draft?: boolean
  /** A local file to upload (media only). */
  filePath?: string
  /** Anything else that should change the hash, for example a file's checksum. */
  hashExtra?: unknown
  /** For collections tracked in the state table: a unique field used to spot an existing, unseeded doc. */
  adopt?: { field: string; value: string }
}

export type SeedOptions = { only: Set<string> | null; force: boolean; dryRun: boolean }

type Doc = { id: number | string; updatedAt?: string; seedHash?: string | null; seededAt?: string | null } & Record<string, unknown>

type Pool = { query(sql: string, params?: unknown[]): Promise<{ rows: Record<string, unknown>[] }> }

type StateRow = { hash: string | null; refId: string | null; seededAt: Date | null }

type Pending = { collection: string; doc: SeedDoc; id: number | string; hash: string; global: boolean }

export type Counter = { created: number; updated: number; unchanged: number; edited: number }

/** Collections and globals whose docs carry no `seedKey` field, so their seed state lives in `seed_state`. */
const STATE_COLLECTIONS = new Set(['media', 'topics'])

export class SeedError extends Error {}

export function describeError(error: unknown): string {
  const e = error as { message?: string; data?: { errors?: { path?: string; message?: string }[] }; cause?: unknown }
  const fields = e.data?.errors?.map((x) => `${x.path ?? '?'}: ${x.message ?? ''}`).join('; ')
  const base = e.message ?? String(error)
  return fields ? `${base} (${fields})` : base
}

export class Seeder {
  readonly counters = new Map<string, Counter>()
  readonly warnings: string[] = []
  step = ''
  private pending: Pending[] = []
  private idCache = new Map<string, number | string>()
  private stateReady = false

  constructor(
    readonly payload: Payload,
    readonly options: SeedOptions,
    private readonly out: (line: string) => void = (line) => console.log(line),
  ) {}

  log(line: string): void {
    this.out(line)
  }

  warn(message: string): void {
    this.warnings.push(`[${this.step}] ${message}`)
    this.out(`  warning: ${message}`)
  }

  private counter(): Counter {
    let c = this.counters.get(this.step)
    if (!c) {
      c = { created: 0, updated: 0, unchanged: 0, edited: 0 }
      this.counters.set(this.step, c)
    }
    return c
  }

  /** Counts a write made outside `upsert` (for example the first admin user). */
  bump(kind: 'created' | 'updated' | 'unchanged'): void {
    this.counter()[kind]++
  }

  // ---- seed_state table (docs that cannot carry seed fields: media, topics, globals) ----

  private get pool(): Pool {
    return (this.payload.db as unknown as { pool: Pool }).pool
  }

  async initState(): Promise<void> {
    if (this.options.dryRun) {
      const { rows } = await this.pool.query(`select to_regclass('public.seed_state') as t`)
      this.stateReady = rows[0]?.t != null
      return
    }
    await this.pool.query(
      `create table if not exists seed_state (
         key text primary key,
         hash text,
         ref_id text,
         seeded_at timestamptz
       )`,
    )
    this.stateReady = true
  }

  private async stateGet(key: string): Promise<StateRow | undefined> {
    if (!this.stateReady) return undefined
    const { rows } = await this.pool.query('select hash, ref_id, seeded_at from seed_state where key = $1', [key])
    const row = rows[0]
    if (!row) return undefined
    return {
      hash: (row.hash as string | null) ?? null,
      refId: (row.ref_id as string | null) ?? null,
      seededAt: row.seeded_at ? new Date(row.seeded_at as string | Date) : null,
    }
  }

  private async stateSet(key: string, hash: string | null, refId: string | number | null, seededAt: Date): Promise<void> {
    if (this.options.dryRun) return
    await this.pool.query(
      `insert into seed_state (key, hash, ref_id, seeded_at) values ($1, $2, $3, $4)
       on conflict (key) do update set hash = excluded.hash, ref_id = excluded.ref_id, seeded_at = excluded.seeded_at`,
      [key, hash, refId == null ? null : String(refId), seededAt],
    )
  }

  // ---- collection metadata ----

  private config(collection: string) {
    const entry = (this.payload.collections as unknown as Record<string, { config: Record<string, unknown> }>)[collection]
    if (!entry) throw new SeedError(`Unknown collection "${collection}"`)
    return entry.config as {
      versions?: false | { drafts?: unknown }
      flattenedFields: { name: string }[]
    }
  }

  private hasDrafts(collection: string): boolean {
    const v = this.config(collection).versions
    return Boolean(v && typeof v === 'object' && v.drafts)
  }

  private hasVersions(collection: string): boolean {
    return Boolean(this.config(collection).versions)
  }

  private usesState(collection: string): boolean {
    return STATE_COLLECTIONS.has(collection)
  }

  // ---- lookups ----

  /** The id of a seeded doc, or undefined when it does not exist yet. */
  async resolve(collection: string, key: string): Promise<number | string | undefined> {
    const cacheKey = `${collection}|${key}`
    const cached = this.idCache.get(cacheKey)
    if (cached !== undefined) return cached

    let id: number | string | undefined
    if (this.usesState(collection)) {
      const row = await this.stateGet(key)
      if (row?.refId) {
        id = /^\d+$/.test(row.refId) ? Number(row.refId) : row.refId
        const found = await this.exists(collection, id)
        if (!found) id = undefined
      }
    } else {
      const { docs } = await this.payload.find({
        collection: collection as never,
        where: { seedKey: { equals: key } },
        limit: 1,
        depth: 0,
        overrideAccess: true,
        select: { id: true } as never,
      })
      id = (docs[0] as Doc | undefined)?.id
    }
    if (id !== undefined) this.idCache.set(cacheKey, id)
    return id
  }

  private async exists(collection: string, id: number | string): Promise<boolean> {
    try {
      await this.payload.findByID({ collection: collection as never, id, depth: 0, overrideAccess: true, select: { id: true } as never })
      return true
    } catch {
      return false
    }
  }

  private async resolveRefs(refs: SeedDoc['refs']): Promise<{ resolved: Record<string, unknown>; missing: string[] }> {
    const resolved: Record<string, unknown> = {}
    const missing: string[] = []
    for (const [field, ref] of Object.entries(refs ?? {})) {
      const ids: (number | string)[] = []
      let complete = true
      for (const key of ref.keys) {
        const id = await this.resolve(ref.collection, key)
        if (id === undefined) complete = false
        else ids.push(id)
      }
      if (complete) resolved[field] = ref.many ? ids : ids[0]
      else missing.push(field)
    }
    return { resolved, missing }
  }

  private async expandTokens(value: unknown, missing: string[], where: string): Promise<unknown> {
    if (isToken(value)) {
      const id = await this.resolve(value.collection, value.$ref)
      if (id === undefined) missing.push(where)
      return id
    }
    if (Array.isArray(value)) {
      const out: unknown[] = []
      for (let i = 0; i < value.length; i++) out.push(await this.expandTokens(value[i], missing, `${where}.${i}`))
      return out
    }
    if (value && typeof value === 'object') {
      const out: Record<string, unknown> = {}
      for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
        const expanded = await this.expandTokens(v, missing, `${where}.${k}`)
        if (expanded !== undefined) out[k] = expanded
      }
      return out
    }
    return value
  }

  /** The doc's data with every relationship and nested reference turned into ids; `missing` lists what could not be. */
  private async prepare(doc: SeedDoc): Promise<{ data: Record<string, unknown>; missing: string[] }> {
    const { resolved, missing } = await this.resolveRefs(doc.refs)
    const expanded = (await this.expandTokens(doc.data, missing, 'data')) as Record<string, unknown>
    return { data: { ...expanded, ...resolved }, missing }
  }

  /** Latest time anyone touched the doc, counting saved versions (an unpublished draft counts as an edit). */
  private async lastTouched(collection: string, doc: Doc): Promise<number> {
    let t = doc.updatedAt ? Date.parse(doc.updatedAt) : 0
    if (this.hasVersions(collection)) {
      const { docs } = await this.payload.findVersions({
        collection: collection as never,
        where: { parent: { equals: doc.id } },
        sort: '-updatedAt',
        limit: 1,
        depth: 0,
        overrideAccess: true,
      })
      const v = docs[0] as { updatedAt?: string } | undefined
      if (v?.updatedAt) t = Math.max(t, Date.parse(v.updatedAt))
    }
    return t
  }

  // ---- upsert ----

  private async existing(collection: string, doc: SeedDoc): Promise<{ doc: Doc; hash: string | null; seededAt: number | null } | undefined> {
    if (this.usesState(collection)) {
      const id = await this.resolve(collection, doc.key)
      if (id === undefined) return undefined
      const row = await this.stateGet(doc.key)
      const found = (await this.payload.findByID({ collection: collection as never, id, depth: 0, overrideAccess: true })) as unknown as Doc
      return { doc: found, hash: row?.hash ?? null, seededAt: row?.seededAt ? row.seededAt.getTime() : null }
    }
    const { docs } = await this.payload.find({
      collection: collection as never,
      where: { seedKey: { equals: doc.key } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    const found = docs[0] as Doc | undefined
    if (!found) return undefined
    return { doc: found, hash: found.seedHash ?? null, seededAt: found.seededAt ? Date.parse(found.seededAt) : null }
  }

  async upsert(collection: string, seedDoc: SeedDoc): Promise<void> {
    try {
      await this.upsertInner(collection, seedDoc)
    } catch (error) {
      throw new SeedError(`${collection} "${seedDoc.key}": ${describeError(error)}`)
    }
  }

  private async upsertInner(collection: string, seedDoc: SeedDoc): Promise<void> {
    const counter = this.counter()
    const hash = seedHash({ data: seedDoc.data, refs: seedDoc.refs, extra: seedDoc.hashExtra })
    const found = await this.existing(collection, seedDoc)

    let action: 'create' | 'update' | 'skip' = 'create'
    if (found) {
      const touched = await this.lastTouched(collection, found.doc)
      const edited = found.seededAt !== null && touched > found.seededAt + EDIT_GRACE_MS
      if (found.hash === hash) {
        action = edited && this.options.force ? 'update' : 'skip'
      } else if (edited && !this.options.force) {
        counter.edited++
        this.warn(`${collection} "${seedDoc.key}" was edited in the CMS after seeding; left alone (use --force to overwrite)`)
        return
      } else {
        action = 'update'
      }
    } else if (this.usesState(collection) && seedDoc.adopt) {
      const clash = await this.payload.find({
        collection: collection as never,
        where: { [seedDoc.adopt.field]: { equals: seedDoc.adopt.value } },
        limit: 1,
        depth: 0,
        overrideAccess: true,
        select: { id: true } as never,
      })
      if (clash.docs[0]) {
        const id = (clash.docs[0] as Doc).id
        if (!this.options.force) {
          counter.edited++
          this.warn(`${collection} "${seedDoc.key}" already exists but was not created by the seeder; left alone (use --force to take it over)`)
          return
        }
        await this.stateSet(seedDoc.key, null, id, new Date())
        this.idCache.set(`${collection}|${seedDoc.key}`, id)
        return this.upsertInner(collection, seedDoc)
      }
    }

    if (action === 'skip') {
      counter.unchanged++
      return
    }

    const { data, missing } = await this.prepare(seedDoc)
    const seededAt = new Date()
    if (this.hasDrafts(collection)) data._status = seedDoc.draft ? 'draft' : 'published'
    if (!this.usesState(collection)) {
      data.seedKey = seedDoc.key
      data.seededAt = seededAt.toISOString()
      if (missing.length === 0) data.seedHash = hash
    }

    if (this.options.dryRun) {
      if (action === 'create') counter.created++
      else counter.updated++
      this.log(`  would ${action} ${collection} ${seedDoc.key}`)
      return
    }

    let id: number | string
    if (action === 'create') {
      const created = (await this.payload.create({
        collection: collection as never,
        data: data as never,
        depth: 0,
        overrideAccess: true,
        ...(seedDoc.filePath ? { filePath: seedDoc.filePath } : {}),
      })) as unknown as Doc
      id = created.id
      counter.created++
    } else {
      id = found!.doc.id
      await this.payload.update({
        collection: collection as never,
        id,
        data: data as never,
        depth: 0,
        overrideAccess: true,
        ...(seedDoc.filePath ? { filePath: seedDoc.filePath } : {}),
      })
      counter.updated++
    }
    this.idCache.set(`${collection}|${seedDoc.key}`, id)

    if (this.usesState(collection)) await this.stateSet(seedDoc.key, missing.length === 0 ? hash : null, id, new Date())
    if (missing.length > 0) {
      this.pending.push({ collection, doc: seedDoc, id, hash, global: false })
    }
  }

  async upsertGlobal(slug: string, seedDoc: SeedDoc): Promise<void> {
    try {
      await this.upsertGlobalInner(slug, seedDoc)
    } catch (error) {
      throw new SeedError(`global "${slug}": ${describeError(error)}`)
    }
  }

  private async upsertGlobalInner(slug: string, seedDoc: SeedDoc): Promise<void> {
    const counter = this.counter()
    const stateKey = `global:${slug}`
    const hash = seedHash({ data: seedDoc.data, refs: seedDoc.refs })
    const row = await this.stateGet(stateKey)

    if (row) {
      const sameHash = row.hash === hash
      if (sameHash && !this.options.force) {
        counter.unchanged++
        return
      }
      const current = (await this.payload.findGlobal({ slug: slug as never, depth: 0, overrideAccess: true })) as unknown as Doc
      const touched = current.updatedAt ? Date.parse(current.updatedAt) : 0
      const edited = row.seededAt !== null && touched > row.seededAt.getTime() + EDIT_GRACE_MS
      if (sameHash && !edited) {
        counter.unchanged++
        return
      }
      if (!sameHash && edited && !this.options.force) {
        counter.edited++
        this.warn(`global "${slug}" was edited in the CMS after seeding; left alone (use --force to overwrite)`)
        return
      }
    }

    const { data, missing } = await this.prepare(seedDoc)
    const isCreate = !row
    if (this.options.dryRun) {
      if (isCreate) counter.created++
      else counter.updated++
      this.log(`  would ${isCreate ? 'create' : 'update'} global ${slug}`)
      return
    }
    await this.payload.updateGlobal({ slug: slug as never, data: data as never, depth: 0, overrideAccess: true })
    if (isCreate) counter.created++
    else counter.updated++
    await this.stateSet(stateKey, missing.length === 0 ? hash : null, null, new Date())
    if (missing.length > 0) this.pending.push({ collection: slug, doc: seedDoc, id: slug, hash, global: true })
  }

  /** Writes relationships whose targets did not exist yet when the doc was first written. */
  async linkPass(): Promise<void> {
    if (this.options.dryRun) return
    const items = this.pending
    this.pending = []
    for (const item of items) {
      this.step = `link ${item.collection}`
      const { data, missing } = await this.prepare(item.doc)
      if (missing.length > 0) {
        this.warn(`${item.collection} "${item.doc.key}": could not link ${missing.join(', ')}; it will be retried on the next run`)
      }
      const complete = missing.length === 0
      const seededAt = new Date()
      try {
        if (item.global) {
          await this.payload.updateGlobal({ slug: item.collection as never, data: data as never, depth: 0, overrideAccess: true })
          if (complete) await this.stateSet(`global:${item.collection}`, item.hash, null, seededAt)
        } else {
          if (this.hasDrafts(item.collection)) data._status = item.doc.draft ? 'draft' : 'published'
          if (!this.usesState(item.collection)) {
            data.seedKey = item.doc.key
            data.seededAt = seededAt.toISOString()
            if (complete) data.seedHash = item.hash
          }
          await this.payload.update({ collection: item.collection as never, id: item.id, data: data as never, depth: 0, overrideAccess: true })
          if (this.usesState(item.collection) && complete) await this.stateSet(item.doc.key, item.hash, item.id, seededAt)
        }
      } catch (error) {
        throw new SeedError(`linking ${item.collection} "${item.doc.key}": ${describeError(error)}`)
      }
    }
  }

  totals(): Counter {
    const total: Counter = { created: 0, updated: 0, unchanged: 0, edited: 0 }
    for (const c of this.counters.values()) {
      total.created += c.created
      total.updated += c.updated
      total.unchanged += c.unchanged
      total.edited += c.edited
    }
    return total
  }
}

export type Step = {
  name: string
  run: (seeder: Seeder) => Promise<void>
}
