import test from 'node:test'
import assert from 'node:assert/strict'
import { tokenValidity, tokenRemainingChart } from '../../src/tools/components/rundeckTokenValidity.js'

const reported = {source:'operator-register'}
test('historical observations and unknown expiry never imply current validity',()=>{
  assert.equal(tokenValidity({source:'observation',seconds_remaining:86400}).text,'Unknown')
  assert.equal(tokenValidity(reported).text,'Unknown')
})
test('validity uses reported issue and expiry duration only',()=>{
  const value=tokenValidity({...reported,seconds_remaining:86400*15+3600,validity_seconds:86400*30})
  assert.equal(value.text,'15d 1h')
  assert.equal(value.tone,'valid')
  assert.ok(value.percent>50 && value.percent<51)
  assert.equal(tokenValidity({...reported,seconds_remaining:86400*15}).percent,null)
})
test('expiry warning and blocked runner override remaining',()=>{
  assert.equal(tokenValidity({...reported,seconds_remaining:86400*7}).tone,'warning')
  assert.equal(tokenValidity({...reported,seconds_remaining:86400}).tone,'danger')
  assert.equal(tokenValidity({...reported,seconds_remaining:0}).text,'Expired')
  assert.equal(tokenValidity({...reported,seconds_remaining:86400*30,deployment_state:'BLOCKED'}).text,'ACL pending')
})

test('absolute chart displays expiry-only readers without implying a lifetime percentage',()=>{
  const chart=tokenRemainingChart([
    {...reported,kind:'reader',seconds_remaining:29.5*86400},
    {...reported,kind:'prod_reader',seconds_remaining:29.9*86400},
    {...reported,kind:'runner',deployment_state:'BLOCKED'}
  ])
  assert.equal(chart.maxDays,30)
  assert.equal(chart.rows[0].days,29.5)
  assert.equal(chart.rows[0].percent,null)
  assert.equal(chart.rows[1].days,29.9)
  assert.equal(chart.rows[2].days,null)
  assert.equal(chart.rows[2].text,'ACL pending')
})
test('chart extends its axis for long validity and does not plot unknown as zero',()=>{
  const chart=tokenRemainingChart([{...reported,kind:'reader',seconds_remaining:41*86400},{...reported,kind:'prod_reader',seconds_remaining:0}])
  assert.equal(chart.maxDays,50)
  assert.equal(chart.rows[1].days,0)
  assert.equal(chart.rows[2].days,null)
  assert.equal(tokenRemainingChart([{kind:'reader',source:'observation',seconds_remaining:10}]).rows[0].days,null)
})
