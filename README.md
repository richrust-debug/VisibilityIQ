# VisibilityIQ — Pilot Platform

Executive presence intelligence across social media, editorial coverage, AI search and SEO.

---

## What this is

A Next.js web application that benchmarks C-suite executive visibility across four channels and generates prioritised, actionable recommendations. Built for pilot use with trusted clients — runs entirely on sample data out of the box, with real API integrations that can be switched on one key at a time.

---

## Quick start (5 minutes)

**Prerequisites:** Node.js 18+ installed. Check with `node --version`.

```bash
# 1. Install dependencies
npm install

# 2. Copy the env template
cp .env.local.example .env.local

# 3. Start the dev server
npm run dev

# 4. Open in browser
# → http://localhost:3000
```

The app runs fully on sample data with no API keys needed. You'll see a "Sample data" badge wherever live data would appear — swap in real keys whenever you're ready.

---

## Project structure

```
visibilityiq/
├── app/
│   ├── dashboard/
│   │   └── page.tsx          ← Main dashboard UI
│   ├── api/
│   │   ├── news/route.ts     ← Editorial mentions (NewsAPI)
│   │   ├── seo/route.ts      ← SEO data (DataForSEO)
│   │   └── ai-search/route.ts← AI visibility (OpenAI)
│   ├── globals.css           ← Design system, fonts, tokens
│   └── layout.tsx
├── components/
│   ├── ScoreRing.tsx         ← Animated circular score
│   ├── ChannelCard.tsx       ← Per-channel metric card
│   ├── Sparkline.tsx         ← 6-month trend chart
│   ├── RecommendationsPanel.tsx
│   └── NewsFeed.tsx          ← Live/sample editorial feed
├── lib/
│   └── data.ts               ← All sample data + types
├── .env.local.example        ← API key template
└── README.md
```

---

## Adding a new executive (for client onboarding)

Open `lib/data.ts` and add a new entry to the `executives` array. Copy the shape of an existing executive — every field is typed and documented. Key fields:

| Field | Description |
|---|---|
| `id` | URL-safe slug, e.g. `jane-smith` |
| `name` | Full name as it appears in search |
| `title` | Job title in full |
| `avatar` | 2-letter initials |
| `overall` | Composite score 0–100 |
| `social / editorial / ai / seo` | Per-channel scores, metrics, 6-month trend |
| `recommendations` | Array of prioritised actions |
| `newsItems` | Fallback editorial mentions (shown before live data loads) |

Scores are manually set for the pilot. The roadmap section below covers auto-scoring.

---

## API integrations

All three integrations fall back to sample data gracefully — the UI shows a badge indicating the data source.

### Editorial — NewsAPI (free)

**Cost:** Free for development (100 req/day). Production plan from $449/month.  
**Sign up:** https://newsapi.org/register  
**What it does:** Searches news articles mentioning the executive's name over the last 90 days.

```
NEWSAPI_KEY=your_key_here
```

The API route is at `app/api/news/route.ts`. It searches for `"First Last"` as an exact phrase, returns the 10 most relevant results, and caches for 1 hour.

**Free alternative:** GDELT Project (https://gdeltproject.org) — no key required, global coverage, but needs more engineering to query. Code stub available on request.

---

### SEO — DataForSEO (free sandbox)

**Cost:** Free sandbox for testing. Production ~$50–150/month depending on volume.  
**Sign up:** https://app.dataforseo.com/register  
**What it does:** Runs a live Google SERP check for the executive's name and returns ranking position, top results.

```
DATAFORSEO_LOGIN=your_email
DATAFORSEO_PASSWORD=your_password
```

The API route is at `app/api/seo/route.ts`. It queries the US locale by default — change `location_code` (line 38) for other markets. Location codes: UK = 2826, UAE = 2784, AU = 2036.

**Free alternative:** Google Search Console API — completely free but requires the executive (or their team) to authenticate their GSC account. Returns branded query impressions and click data. Integration guide: https://developers.google.com/webmaster-tools

---

### AI search visibility — OpenAI (very low cost)

**Cost:** ~$0.001 per executive scan using `gpt-4o-mini`. Scanning 5 executives daily costs under $2/month.  
**Sign up:** https://platform.openai.com  
**What it does:** Sends 4 structured probe queries to GPT-4o-mini and measures whether the executive is mentioned in responses.

```
OPENAI_API_KEY=sk-...
```

The API route is at `app/api/ai-search/route.ts`. The probe queries are defined in the `PROBE_QUERIES` array — customise these for different industries or roles.

**To expand to other AI models** (Perplexity, Gemini), add parallel fetch calls to those APIs using the same pattern. Perplexity API: https://docs.perplexity.ai. Gemini API: https://ai.google.dev (has a free tier).

---

## Deploying to production (Vercel — free tier)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add your environment variables in the Vercel dashboard:
# Project → Settings → Environment Variables
# Add NEWSAPI_KEY, DATAFORSEO_LOGIN, DATAFORSEO_PASSWORD, OPENAI_API_KEY
```

Your app will be live at `https://your-project.vercel.app` within 2 minutes.

For a custom domain (e.g. `visibility.yourclient.com`): Vercel dashboard → Domains → Add.

---

## Adding client authentication (recommended before sharing)

For the pilot, the simplest approach is HTTP Basic Auth via a Vercel middleware:

1. Create `middleware.ts` in the project root:

```typescript
import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const auth = request.headers.get('authorization')
  if (auth) {
    const [, base64] = auth.split(' ')
    const [user, pass] = atob(base64).split(':')
    if (user === process.env.PILOT_USER && pass === process.env.PILOT_PASSWORD) {
      return NextResponse.next()
    }
  }
  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="VisibilityIQ Pilot"' },
  })
}

export const config = { matcher: ['/((?!api).*)'] }
```

2. Add to `.env.local`:
```
PILOT_USER=client
PILOT_PASSWORD=choose_a_strong_password
```

Share the URL + credentials with your pilot clients. Each client gets their own password.

---

## Roadmap (post-pilot)

| Feature | Effort | Notes |
|---|---|---|
| Auto-scoring from API data | Medium | Replace manual scores with calculated composites |
| Multi-client login (Supabase Auth) | Medium | Each client sees only their executives |
| Weekly email report | Low | Next.js + Resend (free tier) |
| LinkedIn OAuth integration | High | Requires executive to authenticate |
| Perplexity + Gemini AI probing | Low | Add parallel calls to ai-search route |
| Competitor benchmarking | Medium | Run same scans against peer executives |
| Historical score tracking (database) | Medium | Supabase free tier, store daily snapshots |
| PDF export | Low | Use Puppeteer or a PDF API |

---

## Customising the design

The entire design system lives in `app/globals.css` as CSS variables:

```css
--bg: #0A0A0F;           /* page background */
--bg-card: #13131C;      /* card surfaces */
--bg-elevated: #1A1A28;  /* elevated elements */
--border: rgba(255,255,255,0.07);
--text-primary: #F0F0F8;
--text-secondary: #8888A0;
```

To switch to a light theme, change `--bg` to `#F8F8FC`, `--bg-card` to `#FFFFFF`, and adjust text/border tokens accordingly. The component CSS is all inline styles referencing these variables, so everything updates automatically.

Fonts are loaded from Google Fonts (DM Serif Display + DM Sans + DM Mono) and can be swapped in `globals.css`.

---

## Support & questions

This is a pilot build. For questions, bugs, or feature requests, reach out directly. When you're ready to scale beyond the pilot — adding a database, multi-tenant auth, and automated data refresh — the architecture is designed to extend cleanly.
