/**
 * A block's anchor on a Pages doc: its editor-set block name (Payload's "Block name"), slugged — `Our story` →
 * `#our-story` — so a single page (About) can be linked to by section. No block name → no anchor.
 */
export function blockAnchor(block: { blockName?: string | null }): string | undefined {
  const slug = block.blockName
    ?.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return slug || undefined
}
