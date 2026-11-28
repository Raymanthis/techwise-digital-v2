import 'dotenv/config'

import { SeedError, Seeder, type SeedOptions } from './core'
import { InputError, loadInputs } from './inputs'
import { buildSteps } from './steps'

/* pnpm seed [--only a,b] [--force] [--dry-run]
   Idempotent: a doc is written only when its seed data changed, and never over an edit made in the CMS
   (unless --force). */

function parseArgs(argv: string[]): SeedOptions {
  const options: SeedOptions = { only: null, force: false, dryRun: false }
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--force') options.force = true
    else if (arg === '--dry-run') options.dryRun = true
    else if (arg === '--only') options.only = new Set((argv[++i] ?? '').split(',').map((s) => s.trim()).filter(Boolean))
    else if (arg.startsWith('--only=')) options.only = new Set(arg.slice(7).split(',').map((s) => s.trim()).filter(Boolean))
    else throw new Error(`Unknown option "${arg}". Use --only a,b  --force  --dry-run`)
  }
  return options
}

function databaseName(): string {
  try {
    return new URL(process.env.DATABASE_URI ?? '').pathname.replace(/^\//, '') || '(unknown)'
  } catch {
    return '(unknown)'
  }
}

async function main(): Promise<number> {
  const options = parseArgs(process.argv.slice(2))
  const inputs = loadInputs()
  const steps = buildSteps(inputs)

  if (options.only) {
    const known = new Set(steps.map((s) => s.name))
    const unknown = [...options.only].filter((name) => !known.has(name))
    if (unknown.length) throw new Error(`Unknown step(s): ${unknown.join(', ')}. Steps: ${[...known].join(', ')}`)
  }

  const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('../payload.config')])
  const payload = await getPayload({ config })
  const seeder = new Seeder(payload, options)
  await seeder.initState()

  console.log(`Seeding database "${databaseName()}"${options.dryRun ? ' (dry run, nothing is written)' : ''}${options.force ? ' (force)' : ''}`)
  for (const step of steps) {
    if (options.only && !options.only.has(step.name)) continue
    seeder.step = step.name
    console.log(`\n== ${step.name}`)
    await step.run(seeder)
    const c = seeder.counters.get(step.name)
    if (c) console.log(`   ${c.created} created, ${c.updated} updated, ${c.unchanged} unchanged${c.edited ? `, ${c.edited} left alone (edited in the CMS)` : ''}`)
  }

  await seeder.linkPass()

  const total = seeder.totals()
  console.log(
    `\nSeed finished: ${total.created} created / ${total.updated} updated / ${total.unchanged} unchanged / ${total.edited} left alone (edited in the CMS)`,
  )
  if (seeder.warnings.length) {
    console.log(`\n${seeder.warnings.length} warning(s):`)
    for (const w of seeder.warnings) console.log(`  ${w}`)
  }
  return 0
}

main()
  .then((code) => process.exit(code))
  .catch((error: unknown) => {
    if (error instanceof InputError || error instanceof SeedError) console.error(`\nSeed failed: ${error.message}`)
    else console.error('\nSeed failed:', error)
    process.exit(1)
  })
