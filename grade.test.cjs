const {test} = require('node:test')
const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync(require('node:path').join(__dirname,'index.html'),'utf8')
const script = html.split('<script id="grading">')[1].split('</script>')[0]
const grade = new Function(script + '\nreturn grade')()
function score(sequence, mode='change'){
  return grade(mode,sequence.map((n,i)=>n===0 ? {ms:i*100,action:'cue'} :
    {ms:i*100,id:8400+Math.abs(n),action:n>0?'add':'remove'}))
}
test('direct control',()=>{
  const s=score([2,3,5,7,8],'direct')
  assert.equal(s.cleanPass,true)
  assert.equal(s.cueToFinalEditMs,null)
  assert.equal(s.firstToLastEditMs,400)
})
test('minimum change trial',()=>{
  const s=score([1,2,0,-1,3,5,7,8])
  assert.equal(s.cleanPass,true)
  assert.equal(s.extraAddsAfterCue,0)
  assert.equal(s.firstRemovalAfterCueMs,100)
  assert.equal(s.cueToFinalEditMs,500)
})
test('recovery leaves a trace even if final state is identical',()=>{
  const s=score([1,2,0,3,4,-1,-4,5,7,8])
  assert.equal(s.pass,true)
  assert.equal(s.cleanPass,false)
  assert.equal(s.extraAddsAfterCue,1)
  assert.equal(s.excessEdits,2)
})
test('missing US city and leftover Canadian city',()=>{
  const s=score([1,2,0,3,5,7])
  assert.equal(s.pass,false)
  assert.deepEqual(s.wrong,[8401,8408])
  assert.equal(s.cueToFinalEditMs,null)
  assert.equal(s.firstRemovalAfterCueMs,null)
})
test('invalid opening cannot pass even with correct final state',()=>{
  assert.equal(score([2,1,0,-1,3,5,7,8]).valid,false)
  assert.equal(score([2,1,0,-1,3,5,7,8]).pass,false)
  assert.equal(score([]).valid,false)
  assert.equal(score([],'direct').pass,false)
})
