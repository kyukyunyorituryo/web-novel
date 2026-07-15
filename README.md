# Astro Web Novel Theme


日本語版は **[README.ja.md](./README.ja.md)** をご覧ください。

A modern **Astro theme** for publishing Japanese novels, Aozora Bunko texts, and web novels.

- 📚 Vertical & horizontal writing modes
- 📖 Optimized reading experience
- 🎨 Light / Dark / Sepia themes
- 🔍 Font size adjustment
- 🖋 Font selection
- 📱 Responsive design
- 📑 Table of contents support
- 📕 Episode navigation for serialized novels
- 🌸 Aozora Bunko notation support
- ⚡ Static site generation

---

## Features

### Reader

- Vertical writing (縦書き)
- Horizontal writing (横書き)
- Mouse wheel page scrolling
- Touch scrolling
- Responsive layout
- Reading progress friendly

### Customization

- Font size
- Font family
- Theme colors
  - Light
  - Dark
  - Sepia
- Writing direction

### Novel Support

- Standalone novels
- Serialized novels
- Table of contents
- Previous / Next episode navigation
- Metadata
- Chapter titles

### Aozora Bunko

Supports many Aozora Bunko features including:

- Ruby
- Emphasis
- Indentation
- Images
- Notes
- Page breaks
- Gaiji conversion
- Unicode conversion

---
# sample page

https://web-novel-evp.pages.dev/

---


# Quick Start

```bash
# Clone the repository
git clone git@github.com:kyukyunyorituryo/web-novel.git
cd capsule-x

# Install dependencies
npm install

# Start dev server
npm run dev
```
Open http://localhost:4321 in your browser.

---

# Project Structure

```
src/
├── components/
│   ├── Reader.astro
│   ├── ReaderControls.astro
│   └── ReaderClient.js
│
├── content/
│   └── novels/
│
├── layouts/
│
├── pages/
│
├── styles/
│   ├── aozora.css
│   └── global.css
│
└── lib/
```

---

# Novel Format

```
src/content/novels/

MyNovel/
├── novel.json
├── 0001.txt
├── 0002.txt
├── 0003.txt
└── images/
```

Example `novel.json`

```json
{
  "title": "My Novel",
  "author": "Author Name",
  "description": "Novel description"
}
```

Example episode

```text
---
title: Episode 1
chapter: Chapter 1
updated: 2026-01-01
---

Novel text...
```

---

# Reader Controls

The reader supports:

- Zoom In / Out
- Theme selection
- Font selection
- Vertical / Horizontal writing

---

# Themes

Light

Dark

Sepia

---

# Keyboard & Mouse

| Action | Description |
|---------|-------------|
| Mouse Wheel | Scroll pages |
| Ctrl + Wheel | Browser zoom |
| Touch | Scroll |
| Click | Show reader menu |

---

# Aozora Bunko Support

Supported notation includes:

- Ruby
- Emphasis
- Jisage
- Chitsuki
- Burasage
- Images
- Notes
- Page breaks
- Unicode gaiji conversion

---

# Screenshots

| Vertical | Horizontal |
|-----------|------------|
| *(add screenshot)* | *(add screenshot)* |

---

# Roadmap

- [ ] Bookmarks
- [ ] Reading progress
- [ ] Search
- [ ] Full-text search
- [ ] Furigana toggle
- [ ] EPUB export
- [ ] PWA support
- [ ] Offline reading
- [ ] Multiple themes
- [ ] Custom fonts

---

# Development

```bash
npm install
npm run dev
```

Build

```bash
npm run build
```

Preview

```bash
npm run preview
```

---

# License

MIT

---

# Acknowledgements

Inspired by

- Aozora Bunko
- Astro
- Modern eBook readers