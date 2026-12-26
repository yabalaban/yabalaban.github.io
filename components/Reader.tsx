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
    let wide: boolean | undefined
    function measure() {
      const hasRoom = prose.clientWidth >= 47 * parseFloat(getComputedStyle(document.documentElement).fontSize)
      if (hasRoom === wide) return
      wide = hasRoom
      prose.classList.toggle('with-margin', wide)
      prose.querySelectorAll('details').forEach(detail => { detail.open = hasRoom })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(prose)
    measure()
    return () => observer.disconnect()
  }, [])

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
