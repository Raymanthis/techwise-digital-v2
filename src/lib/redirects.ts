import redirectRules from '../redirects.json'

type Rule = { from: string; to: string; status: number }

const table = new Map<string, Rule>((redirectRules as Rule[]).map((rule) => [rule.from, rule]))

/**
 * Finds the redirect for an old address. The path must match exactly (a trailing slash is ignored), and the
 * visitor's query string is kept. A target with a #fragment keeps its fragment after the query.
 */
export function resolveRedirect(pathname: string, search: string): { location: string; status: number } | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const rule = table.get(path)
  if (!rule) return null
  const [target, fragment] = rule.to.split('#')
  return { location: `${target}${search}${fragment ? `#${fragment}` : ''}`, status: rule.status }
}
