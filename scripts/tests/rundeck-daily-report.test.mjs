import test from 'node:test'
import assert from 'node:assert/strict'
import { dailyReportWindow, monthlyReportPeriod, customTimeError } from '../../src/tools/components/rundeckMonthlyPeriod.js'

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
