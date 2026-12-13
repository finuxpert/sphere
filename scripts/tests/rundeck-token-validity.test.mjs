import test from 'node:test'
import assert from 'node:assert/strict'
import { tokenValidity } from '../../src/tools/components/rundeckTokenValidity.js'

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
