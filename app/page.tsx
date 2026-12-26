import Image from 'next/image'
import { getBookmarks } from '@/lib/bookmarks'
import { getPosts } from '@/lib/posts'
import Journal from '@/components/Journal'

export default function Home() {
  const entries = [...getPosts(), ...getBookmarks()].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <main>
      <header className="intro">
        <div>
          <h1><span>Hypo<wbr />mnemata</span> <em lang="grc">ὑπομνήματα</em></h1>
          <p>Things read, heard, thought, and worth remembering.</p>
        </div>
        <Image className="tree" src="/assets/windswept-pine.webp" width={960} height={640} alt="" priority />
      </header>
      <Journal entries={entries} />
    </main>
  )
}
