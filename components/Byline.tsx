import type { Post } from '@/lib/posts'

export function EntryDate({ date, full }: { date: string; full?: boolean }) {
  return <time dateTime={date}>{new Date(date).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: full ? 'numeric' : undefined, timeZone: 'UTC',
  })}</time>
}

export function Byline({ post, full }: { post: Post; full?: boolean }) {
  return (
    <div className="meta">
      <svg aria-hidden="true"><use href="#quill" /></svg>
      <EntryDate date={post.date} full={full} />
      <span>·</span>{post.minutes} min read
    </div>
  )
}
