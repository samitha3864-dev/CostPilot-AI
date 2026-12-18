export type TaskType = 'chat'|'classification'|'summarisation'|'code'|'rag'|'agentic';
export type Quality = 'frontier'|'good'|'cheapest';
export type Workload = { id:string; name:string; provider:string; model:string; requests:number; inputTokens:number; outputTokens:number; task:TaskType; quality:Quality; repeatedPrefixPct:number; batchPct:number };
export type ModelPrice = { provider:string; model:string; input:number; output:number; cacheRead:number; cacheWrite:number; batchDiscount:number; tier:'frontier'|'mid'|'small'; tasks:TaskType[]; source:string; checked:string };
export type LineResult = { workload:Workload; currentMonthly:number; recommended:ModelPrice; recommendedMonthly:number; downgradeSaving:number; cacheSaving:number; batchSaving:number; routingSaving:number; committedSaving:number; optimizedMonthly:number; reason:string };
