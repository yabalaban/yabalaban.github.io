import type { Metadata } from 'next'
import Link from 'next/link'
import { getArticle, getAllPostSlugs } from '@/lib/posts'
import { Byline } from '@/components/Byline'
import Reader from '@/components/Reader'
import ThemeToggle from '@/components/ThemeToggle'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return getAllPostSlugs().map(slug => ({ slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const { post } = getArticle(params.slug)
  const images = [post.image || '/journal.png']
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title, description: post.excerpt, images,
      url: '/posts/' + post.slug + '/', siteName: 'Hypomnemata',
      type: 'article', publishedTime: post.date, authors: ['Alexander Balaban'],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt, images },
  }
}

export default function Post({ params }: Props) {
  const { post, blocks, sections } = getArticle(params.slug)
  return (
    <main id="reader">
      <div className="bar">
        <Link className="back" href="/">← Hypomnemata</Link>
        <Link className="about-link" href="/#about">About</Link>
        <ThemeToggle />
      </div>
      <article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'BlogPosting',
          headline: post.title, description: post.excerpt, datePublished: post.date,
          author: { '@type': 'Person', name: 'Alexander Balaban' },
          url: 'https://yabalaban.github.io/posts/' + post.slug + '/',
        }).replace(/</g, '\\u003c') }} />
        <header>
          <Byline post={post} full />
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
        </header>
        {sections.length > 1 && (
          <details className="contents">
            <summary>Contents</summary>
            <nav aria-label="Article sections">
              {sections.map(({ id, title }) => <a key={id} href={'#' + id}>{title}</a>)}
            </nav>
          </details>
        )}
        <Reader blocks={blocks} />
      </article>
      <Link className="back" href="/">← Back to the feed</Link>
    </main>
  )
}
