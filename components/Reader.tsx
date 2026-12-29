'use client'

import { useEffect, useRef } from 'react'
import type { Block } from '@/lib/posts'

function Passage({ block }: { block: Block }) {
  const count = block.links.length
  const label = count === 1 ? '1 link' : count + ' links'
  return (
    <div className="passage">
      <div dangerouslySetInnerHTML={{ __html: block.html }} />
      <details className="margin" open>
        <summary>{block.note ? (count ? 'Note and ' + label : 'Note') : label}</summary>
        {block.note && <div className="margin-note" dangerouslySetInnerHTML={{ __html: block.note }} />}
        {block.links.map(({ title, url }, i) => (
          <a href={url} key={i}>{title}&nbsp;<svg aria-hidden="true"><use href={url.startsWith('/') ? '#arrow' : '#external'} /></svg></a>
        ))}
      </details>
    </div>
  )
}

export default function Reader({ blocks }: { blocks: Block[] }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const prose = ref.current!
    const notes = Array.from(prose.querySelectorAll<HTMLDetailsElement>('.passage > .margin'))
    let wide: boolean | undefined
    function measure() {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
      const hasRoom = prose.clientWidth >= 47 * rem
      if (hasRoom !== wide) {
        wide = hasRoom
        prose.classList.toggle('with-margin', wide)
        notes.forEach(note => { note.open = hasRoom })
        if (!wide) prose.style.minHeight = ''
      }
      if (!wide) return

      // Keep the text in normal flow. Only push a note down if it would overlap the previous one.
      const start = prose.getBoundingClientRect().top
      let nextTop = 0
      const tops = notes.map(note => {
        const anchor = note.parentElement!.getBoundingClientRect().top - start
        const top = Math.max(anchor, nextTop)
        nextTop = top + note.getBoundingClientRect().height + rem
        return top
      })
      notes.forEach((note, i) => { note.style.top = tops[i] + 'px' })
      // A long final note must still clear the navigation below the article.
      prose.style.minHeight = nextTop + 'px'
    }
    // Changing columns and the minimum height can resize the elements we observe.
    let frame = 0
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    })
    observer.observe(prose)
    Array.from(prose.children).forEach(block => observer.observe(block))
    notes.forEach(note => observer.observe(note))
    measure()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [blocks])

  function pair(event: React.SyntheticEvent) {
    const link = (event.target as Element).closest('a')
    if (!link) return
    link.closest('.passage')?.querySelectorAll('a').forEach(other => {
      if (other.href === link.href && other !== link) other.classList.toggle('paired', link.matches(':hover,:focus'))
    })
  }

  return (
    <div ref={ref} className="prose" onMouseOver={pair} onMouseOut={pair} onFocus={pair} onBlur={pair}>
      {blocks.map((block, i) => block.links.length || block.note
        ? <Passage key={i} block={block} />
        : <div key={i} id={block.id} className={block.heading} dangerouslySetInnerHTML={{ __html: block.html }} />)}
    </div>
  )
}
