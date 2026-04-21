# Bipolar Factory — AI Systems Lab Website

A bold, interactive, AI-first website for [Bipolar Factory](https://www.bipolarfactory.com/).

Built with Next.js 14, Tailwind CSS, and Framer Motion.

## ✦ Features

- **Animated dot-grid hero** — reacts to mouse position in real-time
- **Custom cursor** — dot + trailing ring with hover states
- **NOVA AI Terminal** — live chatbot powered by Claude (Anthropic API)
- **Framer Motion animations** — staggered reveals, scroll-triggered sections
- **Futuristic dark UI** — glowing borders, scanlines, noise texture
- **Fully responsive** — mobile-first, smooth on all screen sizes

## ✦ Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| AI Backend | Anthropic API (claude-3-5-haiku) |
| Fonts | Bebas Neue, Space Mono, DM Sans |
| Deploy | Vercel |

## ✦ Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-...
```

Get a key at [console.anthropic.com](https://console.anthropic.com/).

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## ✦ Deploy to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option B — GitHub + Vercel Dashboard

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select your repo
4. Add environment variable: `ANTHROPIC_API_KEY`
5. Click **Deploy**

> The NOVA AI demo requires `ANTHROPIC_API_KEY` to be set in Vercel's Environment Variables. Without it, NOVA will return a graceful error message.

## ✦ Project Structure

```
src/
├── app/
│   ├── api/chat/route.ts     # Anthropic API proxy
│   ├── globals.css           # Custom styles, animations, cursor
│   ├── layout.tsx
│   └── page.tsx              # Assembles all sections
└── components/
    ├── CustomCursor.tsx      # Dot + ring cursor
    ├── Navbar.tsx            # Fixed nav with glass effect
    ├── Hero.tsx              # Canvas grid + animated headline
    ├── About.tsx             # Stats + pillars
    ├── Capabilities.tsx      # 6-card capabilities grid
    ├── AIDemo.tsx            # NOVA terminal chatbot
    └── Contact.tsx           # Form + footer
```

## ✦ Customization

- **Colors** — edit `tailwind.config.js` (cyan, magenta, amber accents)
- **Content** — edit text in each component file
- **NOVA persona** — edit the system prompt in `src/app/api/chat/route.ts`
- **Stats** — update numbers in `Hero.tsx` and `About.tsx`

---

Built to impress. Engineered to scale.
