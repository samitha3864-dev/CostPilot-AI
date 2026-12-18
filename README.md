# CostPilot AI
A Next.js + TypeScript starter for estimating and optimizing LLM API spend. It is intended for engineers and founders who want a transparent first-pass comparison of model costs.

## Quick start
1. Install Node.js LTS and Git.
2. Run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.
4. Run `npm run typecheck`, `npm run lint`, and `npm run build` before deployment.
5. Deploy the repository to Vercel. Add environment variables from `.env.example` only after configuring those services.

## Important pricing note
`src/lib/pricing.ts` contains starter estimates and links to official provider pricing pages. Verify every model, rate, cache rule, batch discount, and checked date against current official documentation before submission. The starter app is not a live pricing feed.

## Current implementation status
- Workload input with multiple workload lines
- Deterministic cost estimate and sequential optimization levers
- Results summary and chart
- Local browser report save
- API endpoint with Zod validation
- Supabase schema starter
- Manual operation without an AI API key

Not yet implemented: live LLM extraction, cloud persistence, transactional email, unique public report pages, generated Open Graph images, IP rate limiting, daily AI spend cap, full model benchmark evidence, and production customer discovery.
