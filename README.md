# Mehtab Singh — AI/ML Portfolio (Next.js)

Next.js 16 + Tailwind + Framer Motion, with an AI assistant powered by Claude.

## Run locally
```bash
npm install
cp .env.example .env.local   # add ANTHROPIC_API_KEY
npm run dev                  # http://localhost:3000
```
Without an API key the site still works; the assistant gives a short fallback answer.

## Edit content
All text (experience, projects, skills, education, certificates) lives in `src/lib/data.ts`.
The page and the AI assistant both read from it.

## Deploy (Vercel)
Import the repo on vercel.com, set the root directory to `web`, and add the
`ANTHROPIC_API_KEY` and `NEXT_PUBLIC_SITE_URL` environment variables.
