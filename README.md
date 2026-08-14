# InsightIQ

An AI-powered SaaS platform for automated business intelligence — real-time KPIs, revenue forecasting, AI executive summaries, and actionable insights.

Built with Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS, and shadcn/ui.

## Tech Stack

| Area        | Technology                                                        |
| ----------- | ----------------------------------------------------------------- |
| Framework   | [Next.js 15](https://nextjs.org/) (App Router, Server Components, Server Actions) |
| UI          | [React 19](https://react.dev/)                                    |
| Language    | TypeScript (strict mode)                                          |
| Styling     | Tailwind CSS 3 + CSS variables (light/dark themes)                |
| Components  | [Radix UI](https://www.radix-ui.com/) / [shadcn/ui](https://ui.shadcn.com/) |
| Animations  | CSS keyframes (`animate-fade-in-up`, `stagger-children`, etc.)    |
| Charts      | [Recharts](https://recharts.org/)                                 |
| AI          | [Google Gemini](https://ai.google.dev/) (`@google/generative-ai`) |
| Database    | Supabase (prepared, optional) — `@supabase/ssr`                   |
| Icons       | [Lucide React](https://lucide.dev/)                               |
| Toasts      | [Sonner](https://sonner.emilkowal.ski/)                           |
| Deployment  | Vercel (with `vercel.json` security headers)                      |

## Getting Started

### Prerequisites

- Node.js 20.x or newer
- npm 10.x or newer

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the template and fill in your values:

```bash
cp .env.example .env.local
```

The app runs without Supabase or Gemini configured (it falls back to demo data), so you can start developing immediately.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable                      | Required | Description                                              |
| ----------------------------- | -------- | -------------------------------------------------------- |
| `NEXT_PUBLIC_APP_URL`         | Yes (prod) | Canonical app URL, e.g. `https://insightiq.example.com`. Used for SEO metadata, sitemap, and robots. |
| `NEXT_PUBLIC_APP_NAME`        | No       | Display name of the app (defaults to `InsightIQ`).       |
| `GEMINI_API_KEY`              | No       | Google Gemini API key. Enables live AI summaries, forecasts, action plans, and chat. Without it, deterministic demo fallbacks are used. |
| `NEXT_PUBLIC_SUPABASE_URL`    | No       | Supabase project URL. Required only when wiring auth/database. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No     | Supabase anonymous (public) key.                          |
| `SUPABASE_SERVICE_ROLE_KEY`   | No       | Supabase service-role key (server-only). Never expose in the browser. |

> Security note: only variables prefixed `NEXT_PUBLIC_` are exposed to the client. Server-only keys (`SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`) must never be prefixed with `NEXT_PUBLIC_`.

## Scripts

| Command               | Description                        |
| --------------------- | ---------------------------------- |
| `npm run dev`         | Start the development server       |
| `npm run build`       | Production build (runs type & lint checks) |
| `npm run start`       | Serve the production build         |
| `npm run lint`        | Run ESLint                         |
| `npm run typecheck`   | Run TypeScript (`tsc --noEmit`)    |
| `npm run format`      | Format code with Prettier          |

## Folder Structure

```
InsightIQ/
├── public/                     # Static assets (og.png, apple-touch-icon.png)
├── src/
│   ├── actions/                # Server Actions (AI generation: ai.ts)
│   ├── app/
│   │   ├── (auth)/             # Login & register pages
│   │   ├── (dashboard)/        # Dashboard shell + analytics/insights/forecast/reports/settings
│   │   ├── (marketing)/        # Public landing page
│   │   ├── api/health/         # Health check endpoint
│   │   ├── error.tsx           # Root client error boundary
│   │   ├── global-error.tsx    # Global error boundary (survives layout failures)
│   │   ├── loading.tsx         # Global loading UI
│   │   ├── not-found.tsx       # 404 page
│   │   ├── robots.ts           # SEO robots.txt
│   │   ├── sitemap.ts          # SEO sitemap.xml
│   │   ├── layout.tsx          # Root layout (fonts, metadata, OG/Twitter cards)
│   │   └── globals.css         # Theme tokens, keyframes, utilities
│   ├── components/
│   │   ├── dashboard/          # Charts, AI panels, tables, KPI grid
│   │   ├── landing/            # Marketing page sections
│   │   ├── layout/             # Sidebar, navbar, mobile nav, footer
│   │   ├── providers/          # Theme / toast providers
│   │   ├── shared/             # ThemeToggle, motion-wrapper (CSS animations), PageHeader
│   │   └── ui/                 # shadcn/ui primitives (Button, Card, Badge, etc.)
│   ├── config/                 # siteConfig, navigation config
│   ├── hooks/                  # useMounted
│   ├── lib/
│   │   ├── supabase/           # Supabase middleware + types (optional)
│   │   ├── gemini.ts           # Gemini API wrapper
│   │   ├── sanitize.ts         # HTML sanitizer for AI-rendered content
│   │   ├── toast.ts            # Sonner toast helpers
│   │   └── utils.ts            # cn() merge helper
│   ├── middleware.ts           # Runs on every request (Supabase session refresh)
│   └── types/                  # Shared TypeScript types
├── .env.example                # Environment variable template
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind theme + keyframes
├── tsconfig.json               # TypeScript strict configuration
├── vercel.json                 # Vercel deployment + security headers
└── package.json
```

## Deployment

### Vercel (recommended)

1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Add environment variables (see table above). At minimum set `NEXT_PUBLIC_APP_URL` to your production URL.
4. Deploy. `vercel.json` applies security headers automatically.

### Other Node.js hosts

```bash
npm run build
npm run start
```

Requires Node.js 20+, the environment variables above, and HTTPS termination (headers like HSTS are configured for Vercel in `vercel.json`).

## Quality Gates

The production build runs ESLint and TypeScript checks automatically. You can also run them directly:

```bash
npm run typecheck   # TypeScript strict
npm run lint        # ESLint
npm run build       # Full production build
```

## AI & Data Notes

- **Gemini**: server actions in `src/actions/ai.ts` call Gemini via `src/lib/gemini.ts`. Without `GEMINI_API_KEY`, deterministic fallback content is returned so the UI always works.
- **Supabase**: optional. `src/middleware.ts` only touches Supabase when `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set; otherwise requests pass straight through.
- **Security**: AI-generated content is sanitized before rendering (`src/lib/sanitize.ts`) to prevent XSS via model output.