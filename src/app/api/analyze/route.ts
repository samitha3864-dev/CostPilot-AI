import { NextResponse } from 'next/server';
import { z } from 'zod';
import { calculatePortfolio } from '@/lib/cost-engine';
const line=z.object({id:z.string(),name:z.string().min(1),provider:z.string(),model:z.string(),requests:z.number().nonnegative(),inputTokens:z.number().nonnegative(),outputTokens:z.number().nonnegative(),task:z.enum(['chat','classification','summarisation','code','rag','agentic']),quality:z.enum(['frontier','good','cheapest']),repeatedPrefixPct:z.number().min(0).max(100),batchPct:z.number().min(0).max(100)});
const body=z.object({lines:z.array(line).min(1).max(20)});
export async function POST(req:Request){try{const json=await req.json();const parsed=body.safeParse(json);if(!parsed.success)return NextResponse.json({error:'Invalid workload input',details:parsed.error.flatten()},{status:400});return NextResponse.json(calculatePortfolio(parsed.data.lines));}catch{return NextResponse.json({error:'Could not process request'},{status:400});}}
