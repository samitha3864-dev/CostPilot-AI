# Prompts

No LLM prompt is active in this API-key-free starter. The required plain-English intake feature is not complete until a server-side LLM call is added, its JSON is validated against a schema, inferred fields are marked, and failure falls back to manual entry.

## Planned system prompt
Extract an LLM API workload from the user's description. Return only JSON matching the supplied schema. Do not invent token counts, request volumes, model names, or percentages. Use null for unknown values and include an `inferred` list for estimates. The user must review and edit all extracted values before cost calculation.
