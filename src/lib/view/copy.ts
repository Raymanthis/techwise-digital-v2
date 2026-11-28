/* Shared by server and client code: filling the {tokens} in Site copy labels. */

/**
 * Fills `{name}` tokens in a CMS label. Returns undefined when the label is empty or a token has no value, so
 * the caller leaves the element out instead of showing half a sentence.
 */
export function fill(template: string | null | undefined, values: Record<string, string | number> = {}): string | undefined {
  if (!template || !template.trim()) return undefined
  let missing = false
  const out = template.replace(/\{(\w+)\}/g, (_, name: string) => {
    const v = values[name]
    if (v === undefined || v === '') {
      missing = true
      return ''
    }
    return String(v)
  })
  return missing ? undefined : out
}

/** A plain label: the text, or undefined when empty. */
export const label = (value: string | null | undefined): string | undefined => (value && value.trim() ? value : undefined)
