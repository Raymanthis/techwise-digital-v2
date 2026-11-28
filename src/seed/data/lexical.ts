/**
 * A small Markdown subset to Lexical editor state, so articles can be written as plain text files.
 * Supports `## ` headings, `- ` bullet lists, `1. ` numbered lists, paragraphs and `[text](url)` links.
 */

type Node = Record<string, unknown>

const base = { format: '', indent: 0, version: 1, direction: 'ltr' as const }

const textNode = (text: string): Node => ({ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })

function inline(text: string): Node[] {
  const out: Node[] = []
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  for (let m = pattern.exec(text); m; m = pattern.exec(text)) {
    if (m.index > last) out.push(textNode(text.slice(last, m.index)))
    out.push({
      type: 'link',
      fields: { url: m[2], newTab: !m[2].startsWith('/'), linkType: 'custom' },
      children: [textNode(m[1])],
      ...base,
      version: 3,
    })
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(textNode(text.slice(last)))
  return out
}

const paragraph = (text: string): Node => ({ type: 'paragraph', children: inline(text), textFormat: 0, ...base })
const heading = (text: string): Node => ({ type: 'heading', tag: 'h2', children: inline(text), ...base })
const list = (kind: 'bullet' | 'number', items: string[]): Node => ({
  type: 'list',
  listType: kind,
  start: 1,
  tag: kind === 'bullet' ? 'ul' : 'ol',
  children: items.map((item, i) => ({ type: 'listitem', value: i + 1, children: inline(item), ...base })),
  ...base,
})

export function markdownToLexical(markdown: string): Record<string, unknown> {
  const children: Node[] = []
  let items: string[] = []
  let kind: 'bullet' | 'number' | null = null
  const flush = () => {
    if (kind && items.length) children.push(list(kind, items))
    items = []
    kind = null
  }
  for (const raw of markdown.split('\n')) {
    const line = raw.trim()
    const bullet = /^-\s+(.*)$/.exec(line)
    const numbered = /^\d+\.\s+(.*)$/.exec(line)
    if (bullet || numbered) {
      const next = bullet ? 'bullet' : 'number'
      if (kind && kind !== next) flush()
      kind = next
      items.push((bullet ?? numbered)![1])
      continue
    }
    flush()
    if (!line) continue
    if (line.startsWith('## ')) children.push(heading(line.slice(3)))
    else children.push(paragraph(line))
  }
  flush()
  return { root: { type: 'root', children, ...base } }
}

/** The visible text of a node. Text inside a paragraph, heading or list item is joined as written; blocks are separated by a space. */
function plainText(node: unknown): string {
  if (!node || typeof node !== 'object') return ''
  const n = node as { type?: string; text?: unknown; children?: unknown[]; root?: unknown }
  if (typeof n.text === 'string') return n.text
  if (n.root) return plainText(n.root)
  const inlineParent = n.type === 'paragraph' || n.type === 'heading' || n.type === 'listitem' || n.type === 'link'
  return (n.children ?? []).map(plainText).join(inlineParent ? '' : ' ')
}

/** Words in the visible text of a Lexical state (link text counts, link addresses do not). */
export function lexicalWordCount(state: unknown): number {
  return plainText(state).split(/\s+/).filter(Boolean).length
}
