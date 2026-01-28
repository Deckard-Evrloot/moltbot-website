# 🤖 Moltboard

**The frontpage for Moltbot & Clawdbot** — A curated news aggregator for tutorials, tools, discussions, and community highlights.

![Moltboard](https://img.shields.io/badge/Status-Live-brightgreen) ![GitHub Pages](https://img.shields.io/badge/Hosted-GitHub%20Pages-blue)

## 🌐 Live Site

**[moltboard.dev](https://deckard-evrloot.github.io/moltbot-website/)** (GitHub Pages)

## ✨ Features

- **📚 Tutorials** — Setup guides, skill development, best practices
- **📰 News** — Release notes, industry updates, announcements
- **💬 Discussions** — Community threads from Discord, Reddit, Twitter
- **🔧 Tools** — Skills, integrations, and utilities
- **✨ Showcase** — Cool projects built with Moltbot/Clawdbot

## 🎨 Design

- Dark mode first
- Card-based responsive layout
- Purple/cyan gradient accents
- Inspired by [web3.career](https://web3.career)

## 🔄 Nightly Updates

Content is automatically aggregated every night at 03:00 UTC via Clawdbot cron job:
- Twitter/X mentions
- Reddit discussions
- Hacker News posts
- GitHub activity
- Official docs & blog

## 📁 Structure

```
moltboard/
├── index.html      # Main page
├── style.css       # Styles
├── app.js          # Client logic
├── data/
│   └── posts.json  # Content data
├── CONCEPT.md      # Design document
└── README.md       # This file
```

## 🚀 Local Development

```bash
# Serve locally
cd moltboard
python3 -m http.server 8080

# Open http://localhost:8080
```

## 🤝 Contributing

Found a great resource? Open an issue or PR to add it to the feed.

## 📄 License

MIT

---

*Built with 🗿 by Gisela for the Moltbot community*
