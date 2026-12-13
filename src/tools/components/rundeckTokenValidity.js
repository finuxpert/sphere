// Operator-reported expiry is not a live authorization or token validation result.
export const TOKEN_KINDS = [
  {kind:'reader', label:'DEV Reader'},
  {kind:'prod_reader', label:'PROD Reader'},
  {kind:'runner', label:'DEV Runner'},
]

export function tokenValidity(item) {
  const unknown={text:'Unknown', tone:'unknown', percent:null}
  if (!item || item.source!=='operator-register') return unknown
  if (item.deployment_state==='BLOCKED') return {text:'ACL pending',tone:'warning',percent:null}
  if (item.deployment_state==='PENDING') return {text:'Pending',tone:'warning',percent:null}
  if (typeof item.seconds_remaining!=='number' || !Number.isFinite(item.seconds_remaining)) return unknown
  const seconds=Math.max(0,item.seconds_remaining)
  const d=Math.floor(seconds/86400), h=Math.floor(seconds%86400/3600), m=Math.floor(seconds%3600/60)
  const percent=Number.isFinite(item.validity_seconds)&&item.validity_seconds>0
    ? Math.min(100,Math.max(0,seconds/item.validity_seconds*100)):null
  const text=seconds===0?'Expired':d>0?`${d}d ${h}h`:h>0?`${h}h ${m}m`:m>0?`${m}m`:'<1m'
  return {text,tone:seconds<=86400?'danger':seconds<=7*86400?'warning':'valid',percent}
}

/** A common absolute day scale works even when the issue date is unknown. */
export function tokenRemainingChart(items) {
  const records=Array.isArray(items)?items:[]
  const rows=TOKEN_KINDS.map(({kind,label})=>{
    const item=records.find(row=>row?.kind===kind)
    const validity=tokenValidity(item)
    const days=item?.source==='operator-register' &&
      !['BLOCKED','PENDING'].includes(item.deployment_state) &&
      Number.isFinite(item.seconds_remaining)
      ? Math.max(0,item.seconds_remaining)/86400 : null
    return {kind,label,...validity,days}
  })
  const maxDays=Math.max(30,Math.ceil(Math.max(0,...rows.map(row=>row.days??0))/10)*10)
  return {rows,maxDays}
}
