# kultur — AI Travel Copilot

An AI-powered travel itinerary generator built for Gen Z travelers. Get hyper-specific, vibe-matched 3-day itineraries with real place names in seconds.

## Tech Stack

- **Next.js 14+** (App Router) + TypeScript
- **Tailwind CSS** + custom shadcn-style components
- **Supabase** (Auth + Postgres)
- **OpenAI API** (GPT-4o-mini, server-side only)
- **Zod** for validation

## Setup

### 1. Supabase Project

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** → **New Query**
3. Paste and run the contents of `supabase/migration.sql`
4. Go to **Authentication** → **Settings**:
   - Enable **Email** provider
   - (Optional) Disable email confirmation for local dev under **Auth** → **Email Templates**
5. Copy your project URL and keys from **Settings** → **API**

### 2. OpenAI API Key

1. Get an API key from [platform.openai.com](https://platform.openai.com)
2. Ensure you have access to `gpt-4o-mini`

### 3. Environment Variables

Copy the example env file and fill in your values:

```bash
cp .env.local.example .env.local
```

Required variables:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-side only) |
| `OPENAI_API_KEY` | Your OpenAI API key |

### 4. Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Push your repo to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Add all environment variables from `.env.local` to Vercel's Environment Variables settings
4. Deploy — Vercel will auto-detect Next.js and configure the build

## Features

- **3 input modes**: Destination, Vibe Picker, Write My Vibe
- **AI vibe analysis**: Describe your dream trip and get matched destinations
- **3-day itineraries**: Real places, Gen Z tone, organized by time of day
- **Save spots**: Bookmark favorite items (requires sign-in)
- **Copy itinerary**: Export your saved spots as text
- **Rate limiting**: 10 requests/IP/minute on itinerary generation
- **Fallback handling**: Graceful fallbacks if OpenAI fails or returns bad data

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── generate-itinerary/  # Itinerary generation endpoint
│   │   ├── vibe-profile/        # Vibe analysis endpoint
│   │   └── saved/               # CRUD for saved items
│   ├── auth/                    # Sign in / Sign up page
│   ├── results/                 # Trip results page
│   ├── saved/                   # Saved items page
│   ├── layout.tsx               # Root layout with auth + navbar
│   └── page.tsx                 # Home page with 3 input tabs
├── components/
│   ├── ui/                      # Reusable UI components
│   ├── home/                    # Home page tab components
│   ├── results/                 # Results page components
│   └── saved/                   # Saved page components
├── lib/
│   ├── supabase/                # Supabase client + server helpers
│   ├── schemas.ts               # Zod schemas
│   ├── fallbacks.ts             # AI fallback data
│   ├── openai.ts                # OpenAI client
│   ├── rate-limit.ts            # In-memory rate limiter
│   └── utils.ts                 # Utility functions
└── supabase/
    └── migration.sql            # Database schema + RLS policies
```
