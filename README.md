# wazeruan.github.io

A minimal, fast technical blog built with [Astro](https://astro.build/), deployed free on GitHub Pages at **https://wazeruan.github.io**.

## Features

- Clean editorial typography with automatic light/dark mode
- Build-time LaTeX math via KaTeX (`$...$` inline and `$$...$$` display)
- Dual-theme syntax highlighting (Shiki) with one-click copy buttons
- Automatic Table of Contents, reading time, tags, RSS (`/rss.xml`), and sitemap
- Browser-based rich-text posting via [Pages CMS](https://app.pagescms.org) (no local Git or raw Markdown required)

## Publish a Post From Your Browser (No Markdown Required)

1. Go to **[app.pagescms.org](https://app.pagescms.org)** and sign in with your GitHub account (`wazeruan`).
2. Select **`wazeruan/wazeruan.github.io`**.
3. Open **Blog Posts** and click **Add an entry**.
4. Write using the visual editor (headings, bold, links, code blocks, image uploads), set a date, and click **Save**.
5. GitHub Actions automatically rebuilds and updates `https://wazeruan.github.io` in ~1 minute.

You can also edit your **About Page** directly inside Pages CMS.

## Local Development

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run check    # TypeScript + Astro diagnostics
npm run build    # production build to dist/
```

## Customization

- **Site title, bio, links**: edit `src/config.ts`
- **About page**: edit `src/content/pages/about.md` (or via Pages CMS)
- **Posts**: `src/content/posts/*.md`
- **Colors & typography**: `src/styles/global.css`
