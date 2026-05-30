# 🍳 Lutuin Natin — Filipino Recipes

A cute, mobile-first Filipino recipe app. Add recipes from your phone, embed TikTok videos, search by ingredient, all stored in a free Supabase database.

Built with **Astro + Tailwind + Supabase**. Deployed on Vercel.

---

## 🚀 First-time setup (15 minutes)

You'll do this **once**. After that, adding recipes is just a tap on the ＋ button.

### 1. Create a Supabase project (free)

1. Go to [supabase.com](https://supabase.com) → sign in with GitHub.
2. Click **"New project"**. Pick any name (e.g. `lutuin-natin`), set a strong database password (save it somewhere), pick the nearest region.
3. Wait ~1 minute for setup.

### 2. Create the recipes table

1. In your new project, click **SQL Editor** in the sidebar → **New query**.
2. Open the file `supabase-schema.sql` from this repo, copy ALL of it.
3. Paste into the editor → click **Run**.
4. Click **Table Editor** in the sidebar — you should see a `recipes` table with 3 sample rows. ✅

### 3. Create your login

1. Click **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter your email and a password (at least 6 chars). Tick "Auto Confirm User" so you don't need to verify email.
3. Click **Create user**. This is the account you'll use to add/edit recipes.

### 4. Copy your Supabase keys

1. Click **Settings** (gear icon) → **API**.
2. Copy these two values:
   - **Project URL** (looks like `https://abcd1234.supabase.co`)
   - **anon public** key (a long string)

### 5. Set up local environment (optional — only if you want to run locally)

1. Copy `.env.example` to `.env`.
2. Paste your URL and anon key.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open `http://localhost:4321`.

### 6. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) → your `recipe` project.
2. **Settings → Environment Variables** → add these two:
   - `PUBLIC_SUPABASE_URL` = your project URL
   - `PUBLIC_SUPABASE_ANON_KEY` = your anon key
3. Click **Deployments** → click the latest one → **Redeploy**.
4. Done! Open your Vercel URL on your phone. 📱

---

## ✍️ How to add a recipe (on your phone)

1. Open the site → tap **Login** (URL: `/login`) → log in with the email/password you set up.
2. Stay logged in (the site remembers you).
3. Tap the big **＋** button at the bottom.
4. Fill in title, category, ingredients, instructions.
5. Paste a TikTok link in the TikTok field — it'll auto-embed the video.
6. Paste a photo URL if you have one (long-press an image online → "Copy image link").
7. Tap **Save recipe** — done! ✨

To **edit** or **delete**: open any recipe → tap ✏️ or 🗑️ in the top-right (visible only when logged in).

---

## ✨ Features

- 📱 **Mobile-first cute UI** — pastel pinks/peaches, rounded "Fredoka" + "Quicksand" fonts, sticky bottom nav
- 🔎 **Instant search** by name, ingredient, or tag
- 🏷️ **Category filter** — Ulam, Sabaw, Pancit, Kakanin, Dessert, Merienda, etc.
- 📹 **TikTok embed** — paste link, it plays on the page
- 🎲 **Random recipe** — "Surprise me" button
- ⭐ **Featured** section on home
- 🖨️ **Print-friendly** view
- 🔒 **Auth-gated editing** — public can view; only you can add/edit/delete
- ☁️ **Cloud storage** — recipes synced across all your devices via Supabase

---

## 🧰 Project structure

```
recipe/
├─ supabase-schema.sql         ← Run this in Supabase SQL Editor (one time)
├─ src/
│  ├─ lib/supabase.ts          ← Supabase client init
│  ├─ components/
│  │  ├─ RecipeCard.astro
│  │  ├─ RecipeForm.astro      ← Shared add/edit form
│  │  └─ TikTokEmbed.astro
│  ├─ layouts/Layout.astro     ← Header + mobile bottom nav
│  ├─ pages/
│  │  ├─ index.astro           ← Home (list + search)
│  │  ├─ login.astro           ← Email/password login
│  │  ├─ add.astro             ← Add recipe form
│  │  ├─ random.astro          ← Random redirect
│  │  ├─ search.astro          ← Redirect to home search
│  │  ├─ recipes/[id].astro    ← Recipe detail (with TikTok)
│  │  └─ edit/[id].astro       ← Edit recipe form
│  └─ styles/global.css
├─ public/                     ← Static assets (favicon)
├─ astro.config.mjs            ← Vercel SSR adapter
├─ tailwind.config.mjs         ← Cute color palette
├─ vercel.json
└─ package.json
```

---

## 🛠️ Tech

- **Astro 5** (SSR mode on Vercel)
- **Tailwind CSS** with custom pastel palette
- **Supabase** (PostgreSQL + Auth + Row Level Security)
- **Fonts:** Fredoka (display) + Quicksand (body) + Caveat (handwritten accents)

---

Happy cooking! 🇵🇭🌸
