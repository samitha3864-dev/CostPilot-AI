import { PRICES } from './pricing';
import { LineResult, ModelPrice, Workload } from './types';
const usd = (n:number) => Math.max(0,n);
export function calculateLine(w:Workload):LineResult {
 const current = PRICES.find(p=>p.provider===w.provider && p.model===w.model) ?? PRICES[0];
 const candidates = PRICES.filter(p=>p.tasks.includes(w.task) && (w.quality==='frontier' ? p.tier==='frontier' : w.quality==='good' ? p.tier!=='small' : true));
 const recommended = [...candidates].sort((a,b)=>a.input+a.output-b.input-b.output)[0] ?? current;
 const tokensIn=w.requests*w.inputTokens/1_000_000, tokensOut=w.requests*w.outputTokens/1_000_000;
 const cost=(p:ModelPrice)=>tokensIn*p.input+tokensOut*p.output;
 const currentMonthly=usd(cost(current));
 const downgraded=usd(cost(recommended));
 const downgradeSaving=Math.max(0,currentMonthly-downgraded);
 // Apply levers sequentially to remaining cost so savings cannot exceed the remaining spend.
 let remaining=downgraded;
 const cacheSaving=Math.min(remaining, tokensIn*(w.repeatedPrefixPct/100)*Math.max(0,recommended.input-recommended.cacheRead)); remaining-=cacheSaving;
 const batchSaving=Math.min(remaining, remaining*(w.batchPct/100)*recommended.batchDiscount); remaining-=batchSaving;
 const routedShare=0.2; // Assumption: route 20% of eligible easy requests to a small model.
 const small=PRICES.find(p=>p.tier==='small' && p.tasks.includes(w.task));
 const routingSaving=small ? Math.min(remaining, remaining*routedShare*Math.max(0,1-(small.input+small.output)/(recommended.input+recommended.output))) : 0; remaining-=routingSaving;
 const committedSaving=remaining*.2; remaining-=committedSaving;
 const optimizedMonthly=Math.max(0,remaining);
 return {workload:w,currentMonthly,recommended,recommendedMonthly:downgraded,downgradeSaving,cacheSaving,batchSaving,routingSaving,committedSaving,optimizedMonthly,reason:`${recommended.model} is the lowest-priced model in the selected quality tier for ${w.task}. Routing assumes 20% of eligible requests are easy; committed capacity assumes 20% off list price.`};
}
export function calculatePortfolio(lines:Workload[]) { const results=lines.map(calculateLine); const current=results.reduce((s,r)=>s+r.currentMonthly,0); const optimized=results.reduce((s,r)=>s+r.optimizedMonthly,0); return {results,currentMonthly:current,optimizedMonthly:optimized,monthlySavings:Math.max(0,current-optimized),annualSavings:Math.max(0,current-optimized)*12}; }
