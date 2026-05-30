# 🍳 Lutuin Natin — Filipino Recipes

A personal, static recipe website. Each recipe is one Markdown file. TikTok videos embed by just pasting the link. Searchable, mobile-friendly, dark-mode, print-friendly. Built with [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com). Hosts free on Vercel.

---

## 🚀 Run it on your computer

You need [Node.js](https://nodejs.org) (version 18 or newer) installed.

```bash
# 1. Install dependencies (one time)
npm install

# 2. Start the dev server
npm run dev
```

Open the URL it prints (usually `http://localhost:4321`). The site reloads as you edit files.

---

## ✍️ How to add a new recipe

1. Go to `src/content/recipes/`.
2. Create a new file: `<dish-name>.md` (e.g. `lumpia-shanghai.md`).
3. Copy this template and fill it in:

```markdown
---
title: "Lumpia Shanghai"
description: "Crispy ground pork spring rolls."
category: "Ulam"
tags: ["pork", "fried", "party food"]
prepTime: "20 mins"
cookTime: "15 mins"
servings: 6
difficulty: "Easy"
image: "https://link-to-photo.jpg"
tiktok: "https://www.tiktok.com/@someone/video/1234567890123456789"
date: 2026-06-01
---

## Ingredients

- ...

## Instructions

1. ...
```

That's it — save the file, refresh, and the new recipe shows up on the homepage and in search automatically.

### Field reference

| Field | Required? | Notes |
|-------|-----------|-------|
| `title` | ✅ | Name of the dish |
| `category` | ✅ | e.g. `Ulam`, `Sabaw`, `Pancit`, `Kakanin`, `Dessert`, `Merienda` |
| `description` | optional | Shown as subtitle |
| `tags` | optional | List of tags for search |
| `prepTime` / `cookTime` | optional | e.g. `"15 mins"` |
| `servings` | optional | Number |
| `difficulty` | optional | `Easy`, `Medium`, or `Hard` |
| `image` | optional | URL of dish photo |
| `tiktok` | optional | **Just paste the full TikTok video link** — it embeds the playable video |
| `featured` | optional | `true` if you want to highlight it |
| `date` | optional | YYYY-MM-DD — newer shows first |

---

## 🌐 Deploy free to Vercel

1. Push this folder to a **GitHub** repo.
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **"Add New Project"** → import your repo.
4. Vercel auto-detects Astro. Just click **Deploy**.
5. Done — you get a URL like `your-recipes.vercel.app`.

After that, every time you `git push` a new recipe, Vercel rebuilds and publishes automatically.

---

## 🧰 Project structure

```
recipe/
├─ src/
│  ├─ content/
│  │  └─ recipes/          ← Your recipe .md files live here
│  ├─ components/          ← Reusable UI (cards, TikTok embed)
│  ├─ layouts/             ← Page shell (header, footer)
│  ├─ pages/               ← URL routes
│  │  ├─ index.astro       ← Homepage (search + grid)
│  │  ├─ random.astro      ← 🎲 random recipe redirect
│  │  └─ recipes/[slug].astro  ← Individual recipe page
│  ├─ styles/global.css
│  └─ content.config.ts    ← Recipe schema (what fields are allowed)
├─ public/                  ← Static files (favicon, etc.)
├─ astro.config.mjs
├─ tailwind.config.mjs
├─ vercel.json
└─ package.json
```

---

## ✨ Features built-in

- 🔎 **Instant search** by name, ingredient, or tag (works offline once loaded)
- 🏷️ **Category filter** chips
- 📹 **TikTok embed** — paste the link, it plays on the page
- 🎲 **"Surprise me"** random recipe button
- 🌙 **Dark mode** toggle (remembers your choice)
- 🖨️ **Print-friendly** view (clean, no header/footer when printed)
- 📱 **Mobile-friendly** — works great on your phone while cooking

---

Happy cooking! 🇵🇭
