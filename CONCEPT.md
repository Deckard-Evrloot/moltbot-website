# Moltboard — UI Concept Document

## Vision

**Moltboard** is the frontpage for the Moltbot/Clawdbot ecosystem — a sleek, dark-themed news aggregator that curates the best resources, tutorials, discussions, and updates from across the web. Think "Hacker News meets Product Hunt" but laser-focused on AI agents and specifically Moltbot/Clawdbot.

## Design Philosophy

Inspired by **web3.career** aesthetic:
- **Dark mode first** — Deep blacks (#0a0a0a) with vibrant accent colors
- **Card-based layout** — Clean, scannable content cards
- **Gradient accents** — Purple/cyan/pink neon gradients for CTAs and highlights
- **Minimal chrome** — Content takes center stage
- **Typography-driven** — Bold headlines, readable body text
- **Responsive grid** — 1-3 column layout depending on viewport

## Core Features

### 1. Feed View (Homepage)
- **Hero section**: "Moltboard" branding + tagline + search
- **Filter bar**: All | Tutorials | News | Discussions | Tools | Showcase
- **Content cards** displaying:
  - Source icon (Twitter, Reddit, GitHub, Blog, YouTube, etc.)
  - Title (clickable → original source)
  - Snippet/preview
  - Source name + timestamp
  - Tags (e.g., `#setup`, `#skills`, `#integration`)
  - Upvote count (optional, for community engagement later)

### 2. Content Types
| Type | Icon | Sources |
|------|------|---------|
| Tweet | 𝕏 | Twitter/X posts about Moltbot |
| Discussion | 💬 | Reddit threads, Discord highlights |
| Tutorial | 📚 | Blog posts, documentation, guides |
| Video | ▶️ | YouTube tutorials, demos |
| Tool | 🔧 | GitHub repos, skills, integrations |
| News | 📰 | Release notes, announcements |
| Showcase | ✨ | Cool projects built with Moltbot |

### 3. Card Design
```
┌─────────────────────────────────────────────────┐
│ 𝕏  @username · 2h ago                    #tips  │
├─────────────────────────────────────────────────┤
│                                                 │
│  "Just discovered you can chain Moltbot skills  │
│   together for complex workflows. Game          │
│   changer for automation!"                      │
│                                                 │
├─────────────────────────────────────────────────┤
│ 🔗 twitter.com          ▲ 42  💬 5              │
└─────────────────────────────────────────────────┘
```

### 4. Search & Filters
- Full-text search across all content
- Filter by: Source type, date range, tags
- Sort by: Recent, Popular, Trending

### 5. Nightly Aggregation (Agent Task)
Every night at ~03:00 UTC, an automated agent:
1. Searches Twitter for "Moltbot" OR "Clawdbot" mentions
2. Checks Reddit (r/artificial, r/LocalLLaMA, etc.)
3. Scans Hacker News for relevant posts
4. Checks GitHub for new repos/stars
5. Monitors official docs for updates
6. Deduplicates and ranks by relevance
7. Writes to `data/posts.json`
8. Commits + pushes to repo (triggers GitHub Pages rebuild)

## Tech Stack

- **Frontend**: Vanilla HTML/CSS/JS (no framework, fast & simple)
- **Data**: Static JSON (`data/posts.json`)
- **Hosting**: GitHub Pages
- **Aggregation**: Clawdbot cron job with web scraping
- **No backend needed** — pure static site

## Color Palette

```css
--bg-primary: #0a0a0a;
--bg-card: #111111;
--bg-card-hover: #1a1a1a;
--text-primary: #ffffff;
--text-secondary: #888888;
--accent-purple: #8b5cf6;
--accent-cyan: #06b6d4;
--accent-pink: #ec4899;
--gradient: linear-gradient(135deg, #8b5cf6, #06b6d4);
--border: #222222;
```

## Typography

- **Headlines**: Inter or SF Pro Display, 700 weight
- **Body**: Inter, 400 weight
- **Monospace**: JetBrains Mono (for code snippets)

## Responsive Breakpoints

- **Mobile** (<640px): Single column, stacked cards
- **Tablet** (640-1024px): Two columns
- **Desktop** (>1024px): Three columns with sidebar

## Future Enhancements (v2+)

- User accounts & saved posts
- Community upvoting
- Email digest subscription
- RSS feed
- Dark/light mode toggle
- API for external consumption
- AI-powered content summaries

## File Structure

```
moltboard/
├── index.html          # Main page
├── style.css           # All styles
├── app.js              # JS for filtering, search, rendering
├── data/
│   └── posts.json      # Content data
├── assets/
│   └── icons/          # Source icons (twitter, reddit, etc.)
└── CONCEPT.md          # This document
```

---

*Built with 🗿 by Gisela for the Moltbot community*
