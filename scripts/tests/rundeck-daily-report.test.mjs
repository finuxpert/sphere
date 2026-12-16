import test from 'node:test'
import assert from 'node:assert/strict'
import { customEndWib, dailyReportWindow, monthlyReportPeriod, customTimeError } from '../../src/tools/components/rundeckMonthlyPeriod.js'

const now=new Date('2026-01-01T03:30:58Z')
test('full WIB day includes final minute and crosses year',()=>{
  const w=dailyReportWindow('2025-12-31',now)
  const p=monthlyReportPeriod('2025-12',{customStart:w.start,customEnd:w.end,startTime:w.startTime,endTime:w.endTime})
  assert.equal(p.startUtc,'2025-12-30T17:00:00.000Z')
  assert.equal(p.exclusiveEndUtc,'2025-12-31T17:00:00.000Z')
  assert.equal(p.days,1)
})
test('today stops at last completed minute',()=>{
  assert.deepEqual(dailyReportWindow('2026-01-01',now),{start:'2026-01-01',end:'2026-01-01',startTime:'00:00',endTime:'10:30'})
  assert.throws(()=>dailyReportWindow('2026-01-01',new Date('2025-12-31T17:00:11Z')))
})
test('invalid dates and empty or future windows are rejected',()=>{
  for(const date of ['2025-02-29','2026-01-02',''])assert.throws(()=>dailyReportWindow(date,now))
  for(const end of ['09:59','10:00','10:31'])assert.ok(customTimeError('2026-01-01','2026-01-01','10:00',end,now))
})

test('December 1–16 custom range can apply before the end of today',()=>{
  const instant=new Date('2026-12-16T03:51:40Z')
  const error=time=>customTimeError('2026-12-01','2026-12-16','00:00',time,instant)
  assert.ok(error('23:59'))
  const end=customEndWib('2026-12-16','23:59',instant)
  assert.deepEqual(end,{day:'2026-12-16',time:'10:51'})
  assert.equal(error(end.time),'')
  assert.equal(customEndWib('2026-12-16','09:15',instant).time,'09:15')
  assert.equal(customEndWib('2026-12-15','23:59',instant).time,'23:59')
})
test('Until now rolls over at WIB midnight and preserves range checks',()=>{
  const midnight=new Date('2026-12-16T17:00:04Z')
  const end=customEndWib(undefined,'12:00',midnight)
  assert.deepEqual(end,{day:'2026-12-17',time:'00:00'})
  assert.ok(customTimeError(end.day,end.day,'00:00',end.time,midnight))
  assert.ok(customTimeError('2026-11-01',end.day,'00:00',end.time,midnight))
})
