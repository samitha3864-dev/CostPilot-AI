# Architecture

```mermaid
flowchart TD
 A[Visitor] --> B[Next.js workload form]
 B --> C[Manual structured workload]
 B -. optional LLM intake .-> D[Server API + schema validation]
 D --> C
 C --> E[Deterministic cost engine]
 E --> F[Model price and tier catalogue]
 E --> G[Results dashboard]
 G --> H[Report save]
 H --> I[(Supabase - planned)]
 I --> J[Sanitized public report - planned]
```

The browser collects workload lines. A future server-side intake endpoint may parse plain English into validated structured lines; invalid or unavailable AI must fall back to the manual form. Cost calculations stay deterministic in `src/lib/cost-engine.ts`. Next.js is selected for a single TypeScript codebase and server routes. Supabase is the planned persistent store. At 10,000 reports/day, move calculations to stateless workers, add queue-based email delivery, database indexes/partitioning, caching, observability, and strict per-IP quotas.

## Cost and latency bounds
The current version makes no LLM calls and therefore has no LLM spend. Before enabling intake, enforce input length, IP rate limits, request timeout, daily provider budget, and a hard stop when the budget is reached.
