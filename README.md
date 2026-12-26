# Hypomnemata · ὑπομνήματα

Alexander Balaban’s journal of writing and saved links. Next.js exports the journal as static files for GitHub Pages. The deploy workflow publishes pushes to `main`.

## Preview

See the [journal](docs/journal.png), [article](docs/reader.png), and [phone layout](docs/mobile.png).

Run `npm ci` and `npm run dev` for local editing. To review the static output, run `npm run build` and then `python3 -m http.server 4174 --bind 127.0.0.1 --directory out`. Open [the local journal](http://127.0.0.1:4174/).

## Write an essay

Create `posts/your-slug.md` with a quoted date. The filename determines the permalink. The excerpt appears in both the feed and the article header.

```markdown
---
title: "An essay title"
date: "2026-02-26"
excerpt: "A short introduction."
---

## A section

We can [formalize interfaces](https://modelcontextprotocol.io/ "Model Context Protocol").

> [!NOTE]
> A thought about the preceding paragraph.
```

The right margin lists HTTP and HTTPS links and internal links like `/posts/your-slug/` from top-level paragraphs. An optional Markdown link title supplies the short label. Otherwise the linked text appears. A blockquote beginning with `[!NOTE]` immediately after a paragraph adds a margin note. On small screens readers can expand notes and sources in place. Second-level headings get section links.

## Bookmarks

Follow [the bookmark ingestion rules](AGENTS.md) to add links to `bookmarks.json`. Use the original publication date when the page provides one, falling back to the save date for undated links. A blank array is valid. The page groups the combined feed by month and gives each essay a full row. Use [the illustration prompt](docs/bookmark-art.md) for each card. All metadata and artwork are local at build time.

## Images

The homepage and essays without a custom image use `public/journal.png` for social sharing. To override it, place a 1200 × 630 image in `public/` and add a field such as `image: "/wind.png"` to the frontmatter. The browser and Apple icons live in `public/`. Source Serif 4 is bundled with its [license](public/assets/Source-Serif-LICENSE).
