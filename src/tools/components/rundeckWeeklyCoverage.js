// Chart-bucket coverage, not SAP availability, collector success rate or SLA.
const appHost=host=>/^(?:APP[1-5]|AOPH[1-5]PAPPDC)(?:\..*)?$/.test(String(host||'').toUpperCase())
const hasReading=value=>value!==null&&value!==undefined&&value!==''&&Number.isFinite(Number(value))
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
export function weeklyChartCoverage({rows, bucketMinutes, metric, period, asOf=null, now=Date.now()}) {
  const start=Date.parse(period?.startUtc), end=Date.parse(period?.exclusiveEndUtc)
  const step=Number(bucketMinutes)*60000
  if(!Array.isArray(rows)||!['cpu','ram'].includes(metric)||!Number.isFinite(start)||!Number.isFinite(end)||
     !Number.isFinite(step)||step<60000||end<=start||end-start>7*86400000||!Number.isFinite(now))return null
  const snapshot=Date.parse(asOf||'')
  const cutoff=Math.min(end,now,Number.isFinite(snapshot)?snapshot:now)
  const expected=Math.max(0,Math.floor((cutoff-start)/step))
  if(!expected)return null
  const observed=new Set()
  for(const row of rows){
    const at=Date.parse(row?.bucket_start), index=(at-start)/step
    if(appHost(row?.host)&&hasReading(row?.['peak_'+metric+'_pct'])&&Number.isInteger(index)&&index>=0&&index<expected)observed.add(index)
  }
  const gaps=[]
  for(let i=0;i<expected;i++){
    if(observed.has(i))continue
    const from=start+i*step,to=from+step,last=gaps[gaps.length-1]
    if(last&&last.to===from)last.to=to
    else gaps.push({from,to})
  }
  const missing=expected-observed.size
  return {expected,observed:observed.size,missing,pct:observed.size/expected*100,missingHours:missing*step/3600000,gaps,step,cutoff:start+expected*step}
}
export const weeklyCoverageLabel=c=>c
  ? 'Chart coverage '+c.pct.toFixed(1)+'% ('+c.observed+'/'+c.expected+' buckets)'
  : 'Chart coverage unavailable'
export const weeklyGapHours=c=>c?Number(c.missingHours.toFixed(2))+'h without readings':''
export const weeklyGapLabel=gap=>clock.format(new Date(gap.from))+' - '+clock.format(new Date(gap.to))+' WIB (end exclusive)'
