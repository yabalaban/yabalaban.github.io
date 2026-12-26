'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Post } from '@/lib/posts'
import type { Bookmark } from '@/lib/bookmarks'
import { Byline, EntryDate } from './Byline'
import ThemeToggle from './ThemeToggle'

type Entry = Post | Bookmark
const tabs = ['All', 'Writing', 'Bookmarks', 'About']
const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })

function BookmarkCard({ entry }: { entry: Bookmark }) {
  const domain = new URL(entry.url).hostname.replace(/^www\./, '')
  return (
    <a href={entry.url} target="_blank" rel="noopener noreferrer" className="bookmark">
      <div className="cover" aria-hidden="true">
        {entry.image ? <Image src={entry.image} alt="" width={800} height={302} /> : <em>{domain[0].toUpperCase()}</em>}
      </div>
      <div className="caption">
        <h3>{entry.title}&nbsp;<svg aria-hidden="true"><use href="#external" /></svg></h3>
        <div className="meta">
          <span className="domain"><svg aria-hidden="true"><use href="#bookmark" /></svg>{domain}</span>
          <EntryDate date={entry.date} />
        </div>
      </div>
    </a>
  )
}

// Only adjacent bookmarks within a month share a grid.
function timeline(entries: Entry[]) {
  const months = new Map<string, (Post | Bookmark[])[]>()
  for (const entry of entries) {
    const month = entry.date.slice(0, 7)
    if (!months.has(month)) months.set(month, [])
    const rows = months.get(month)!
    const previous = rows[rows.length - 1]
    if ('slug' in entry) rows.push(entry)
    else if (Array.isArray(previous)) previous.push(entry)
    else rows.push([entry])
  }
  return Array.from(months, ([month, rows]) => (
    <section className="month" key={month}>
      <h2>{monthFormat.format(new Date(month + '-01'))}</h2>
      {rows.map(row => Array.isArray(row) ? (
        <div className="bookmarks" key={row[0].url}>
          {row.map(entry => <BookmarkCard key={entry.url} entry={entry} />)}
        </div>
      ) : (
        <Link className="post" key={row.slug} href={'/posts/' + row.slug + '/'}>
          <Byline post={row} />
          <h3>{row.title}&nbsp;<svg aria-hidden="true"><use href="#arrow" /></svg></h3>
          <p>{row.excerpt}</p>
        </Link>
      ))}
    </section>
  ))
}

export default function Journal({ entries }: { entries: Entry[] }) {
  const [view, setView] = useState('all')
  useEffect(() => {
    function select() {
      const name = location.hash.slice(1)
      setView(tabs.some(tab => tab.toLowerCase() === name) ? name : 'all')
    }
    select()
    window.addEventListener('hashchange', select)
    return () => window.removeEventListener('hashchange', select)
  }, [])
  const visible = entries.filter(entry => view === 'all' || (view === 'writing' ? 'slug' in entry : 'url' in entry))
  return (
    <>
      <div className="bar">
        <nav className="filters" aria-label="Show">
          {tabs.map(tab => (
            <a key={tab} href={'#' + tab.toLowerCase()} className={tab === 'About' ? 'about-link' : undefined}
              aria-current={view === tab.toLowerCase() ? 'page' : undefined}>{tab}</a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
      {view === 'about' ? (
        <section className="bio prose" aria-label="About">
          <p>Much of what you’ll find here is the sort of thing I’d bring up over lunch, or promise to send you a link to afterwards.</p>
          <p>I’m a software engineer at Meta with broad experience across product, infrastructure, and machine learning, now working on the next generation of models.</p>
          <p>In my free time (if any), I enjoy a good hike, non-fiction books, and playing music.</p>
          <nav className="socials" aria-label="Profiles">
            <a href="https://www.linkedin.com/in/yabalaban/">LinkedIn<svg aria-hidden="true"><use href="#external" /></svg></a>
            <a href="https://x.com/yabalaban">X<svg aria-hidden="true"><use href="#external" /></svg></a>
          </nav>
        </section>
      ) : (
        <section className="timeline" aria-label="Posts and bookmarks">
          {visible.length ? timeline(visible) : <p className="empty">No {view === 'bookmarks' ? 'bookmarks' : 'posts'} yet.</p>}
        </section>
      )}
    </>
  )
}
