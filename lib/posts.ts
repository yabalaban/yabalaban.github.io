import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { remark } from 'remark'
import { toHast } from 'mdast-util-to-hast'
import { sanitize } from 'hast-util-sanitize'
import { toHtml } from 'hast-util-to-html'
import { visit } from 'unist-util-visit'
import type { Element, RootContent } from 'hast'

export interface Post {
  slug: string
  title: string
  date: string
  excerpt: string
  minutes: number
  image?: string
}

export interface Block {
  html: string
  heading?: string
  id?: string
  note?: string
  links: { url: string; title: string }[]
}

const directory = path.join(process.cwd(), 'posts')

export function getAllPostSlugs() {
  return fs.readdirSync(directory).filter(name => name.endsWith('.md')).map(name => name.slice(0, -3))
}

function text(node: RootContent): string {
  if (node.type === 'text') return node.value
  return node.type === 'element' ? node.children.map(text).join('') : ''
}

function readPost(slug: string) {
  const { data, content } = matter(fs.readFileSync(path.join(directory, slug + '.md'), 'utf8'))
  const tree = sanitize(toHast(remark().parse(content)))
  if (tree.type !== 'root') throw new Error('Invalid Markdown in ' + slug)
  const words = tree.children.map(text).join(' ').trim().split(/\s+/).length
  const post: Post = {
    slug, title: data.title, date: data.date, excerpt: data.excerpt,
    minutes: Math.max(1, Math.ceil(words / 200)),
    ...(data.image && { image: data.image }),
  }
  return { post, tree }
}

export function getPosts() {
  return getAllPostSlugs().map(slug => readPost(slug).post)
}

// A marked blockquote belongs to the paragraph immediately above it.
function takeNote(node: Element) {
  if (node.tagName !== 'blockquote') return
  const paragraph = node.children.find(child => child.type === 'element')
  const marker = paragraph?.type === 'element' && paragraph.children[0]
  if (!marker || marker.type !== 'text' || !/^\[!NOTE\](?:\s|$)/.test(marker.value)) return
  marker.value = marker.value.slice(7).trimStart()
  return toHtml(node.children)
}

export function getArticle(slug: string) {
  const { post, tree } = readPost(slug)
  const blocks: Block[] = []
  const sections: { id: string; title: string }[] = []
  let previousParagraph: Block | undefined

  for (const node of tree.children) {
    if (node.type !== 'element') continue
    if (previousParagraph) {
      const note = takeNote(node)
      if (note) {
        previousParagraph.note = note
        previousParagraph = undefined
        continue
      }
    }
    const block: Block = { html: '', links: [] }
    previousParagraph = node.tagName === 'p' ? block : undefined
    if (node.tagName === 'p') {
      visit(node, 'element', link => {
        const { href, title } = link.properties
        if (link.tagName !== 'a' || typeof href !== 'string') return
        if (href.startsWith('/posts/') || /^https?:\/\//i.test(href)) {
          block.links.push({ url: href, title: String(title || text(link) || href) })
        }
      })
    }
    if (/^h[1-6]$/.test(node.tagName)) block.heading = node.tagName
    if (node.tagName === 'h2') {
      const title = text(node)
      const base = title.toLowerCase().replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'section'
      let id = base
      for (let i = 2; sections.some(section => section.id === id); i++) id = base + '-' + i
      block.id = id
      sections.push({ id, title })
    }
    block.html = toHtml(node)
    blocks.push(block)
  }
  return { post, blocks, sections }
}
