import { describe, expect, it } from 'vitest';
import { calculateLine, calculatePortfolio } from './cost-engine';
import { Workload } from './types';
const base:Workload={id:'1',name:'Support bot',provider:'OpenAI',model:'GPT-4.1',requests:100000,inputTokens:1000,outputTokens:300,task:'chat',quality:'good',repeatedPrefixPct:0,batchPct:0};
describe('cost engine',()=>{
 it('calculates positive current monthly spend',()=>{expect(calculateLine(base).currentMonthly).toBeGreaterThan(0)});
 it('returns a recommendation',()=>{expect(calculateLine(base).recommended.model.length).toBeGreaterThan(0)});
 it('does not create negative optimized spend',()=>{expect(calculateLine({...base,requests:1e12}).optimizedMonthly).toBeGreaterThanOrEqual(0)});
 it('caching savings are zero when no prefix repeats',()=>{expect(calculateLine(base).cacheSaving).toBe(0)});
 it('batch savings are zero when no requests are batch eligible',()=>{expect(calculateLine(base).batchSaving).toBe(0)});
 it('does not apply batch discount when provider has no batch discount',()=>{const x={...base,provider:'Mistral',model:'Mistral Large',batchPct:100};expect(calculateLine(x).batchSaving).toBe(0)});
 it('portfolio totals equal sum of individual lines',()=>{const b={...base,id:'2',name:'Nightly summary'};const p=calculatePortfolio([base,b]);expect(p.currentMonthly).toBeCloseTo(calculateLine(base).currentMonthly+calculateLine(b).currentMonthly)});
 it('combined levers never save more than the post-downgrade spend',()=>{const r=calculateLine({...base,repeatedPrefixPct:100,batchPct:100});const levers=r.cacheSaving+r.batchSaving+r.routingSaving+r.committedSaving;expect(levers).toBeLessThanOrEqual(r.recommendedMonthly+1e-9)});
 it('annual savings equal twelve months of monthly savings',()=>{const p=calculatePortfolio([base]);expect(p.annualSavings).toBeCloseTo(p.monthlySavings*12)});
});
