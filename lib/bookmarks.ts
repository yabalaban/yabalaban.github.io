import fs from 'node:fs'
import entries from '@/bookmarks.json'

export interface Bookmark {
  url: string
  title: string
  date: string
  image?: string
}

export function getBookmarks(): Bookmark[] {
  const seen = new Set<string>()
  return (entries as Bookmark[]).map(entry => {
    const url = new URL(entry.url)
    const date = new Date(entry.date)
    if (!/^https?:$/.test(url.protocol) || url.username || url.password || !entry.title?.trim() ||
        !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== entry.date) {
      throw new Error('Invalid bookmark: ' + entry.url)
    }
    const key = url.href.replace(/\/$/, '')
    if (seen.has(key)) throw new Error('Duplicate bookmark: ' + entry.url)
    seen.add(key)
    if (entry.image && (!/^\/bookmarks\/[\w-]+\.(webp|png|jpe?g)$/.test(entry.image) ||
        !fs.existsSync('public' + entry.image))) {
      throw new Error('Invalid bookmark image: ' + entry.image)
    }
    return entry
  })
}
