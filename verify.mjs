import assert from 'node:assert/strict'
import {blueprint,valid,connected,net,spawn,step,fitness,evolution,arenaStep,push,mean,rad,clone,floor,rnd32,genome,HZ,HORIZON} from './engine.js'
const rp=rnd32(7)
let simulations=0
for(let i=0;i<4;i++){
 let bp=blueprint(i)
 assert.ok(valid(bp)&&connected(bp)&&net(bp)>0)
 let bad=clone(bp);bad.e.push({...bad.e[0]});assert.ok(!valid(bad))
 bad=clone(bp);bad.n.push({x:10,y:-20,k:1});assert.ok(!connected(bad))
 for(let terrain=0;terrain<4;terrain++){
  let next=evolution(bp,terrain,42),result,last=-Infinity
  for(let j=1;j<=10;j++){
   while(!(result=next())){}
   assert.equal(result.gen,j)
   assert.ok(result.best.fit>=last)
   last=result.best.fit
   assert.deepEqual(fitness(bp,result.best.g,terrain),{fit:last,score:result.best.score})
   simulations+=j===1?18:16
  }
  if(i===0&&terrain===0){
   console.log('hound 5s, before / after 10 generations',result.first.score,result.best.score)
   assert.ok(result.best.score>10&&result.best.score>result.first.score)
  }
  if(terrain<3){
   let a=spawn(bp,result.best.g)
   for(let t=0;t<HZ*HORIZON;t++)step(a,terrain)
   assert.equal(result.best.score,(mean(a.n)-a.x0)/100)
  }
 }
 for(let j=0;j<20;j++){
   let bp2=blueprint(j%4),a=spawn(bp,genome(bp,rp),-289),b=spawn(bp2,genome(bp2,rp),289,-1)
   let v=null
   while(v===null&&a.t<25*HZ){
    if(a.t%143===0)push(a,6,-2)
    v=arenaStep(a,b,Math.sign(mean(b.n)-mean(a.n)))
    assert.ok(Number.isFinite(mean(b.n)+mean(a.n)))
    assert.ok(b.hp>=0&&a.hp>=0)
   }
   assert.ok([-1,0,1].includes(v))
 }
}
console.log(simulations,'evolution trials, 80 fights and replay/validation tests passed')

import {dash,newCourse,raceStep,courses,trigger,tickPowers,snapshot,rewind,recover,pickup} from './challenge.js'
let races=0,duels=0
const ids=[0,1,2,3,5,6]
for(let i of ids){
 let bp=blueprint(i);assert(valid(bp)&&connected(bp))
 const g=[.42,...Array.from({length:net(bp)*2},(_,i)=>i%2?.84:(.66+i*.205)%1)]
 for(let l=0;l<3;l++){
  let r=newCourse(l),a=spawn(bp,g,-mean(bp.n)),o;
  while(!o){
   if(!a.boost)dash(a);
   if(a.t%340===60)trigger(a,null,r,'guard')
   tickPowers(a);o=raceStep(a,r,1)
   assert(Number.isFinite(mean(a.n)))
  }
  assert(o.finished);assert.equal(r.points,r.gems.filter(p=>p.used).length)
  assert.equal(o.seconds,a.t/HZ+1.5*o.hits)
  assert(o.stars>=1&&o.stars<=3)
  races++
  let x=mean(a.n);assert(recover(a,bp,courses[l].land));assert(Math.abs(mean(a.n)-x)<.001);assert(!recover(a,bp,courses[l].land))
  for(let j of ids){
   const b2=blueprint(j),b=spawn(b2,genome(b2,rp),289,-1),bot=spawn(bp,g,-289,1)
   let outcome=null
   while(outcome===null&&bot.t<2250){
    if(!bot.boost)dash(bot,b,l)
    if(bot.t%360===35)trigger(bot,b,null,'guard')
    if(bot.t%320===47)trigger(bot,b,null,'pulse')
    tickPowers(bot,b);outcome=arenaStep(bot,b,Math.sign(mean(b.n)-mean(bot.n)),undefined,l)
   }
   assert([-1,0,1].includes(outcome));assert(Number.isFinite(mean(b.n)+mean(bot.n)));duels++
  }
 }
}
let bp=blueprint(5),body=spawn(bp,genome(bp,rp)),s={me:body,foe:null,course:newCourse(0),cds:[0,0],tape:[]}
s.tape.push(snapshot(s));for(let i=0;i<165;i++)raceStep(body,s.course,1)
assert(s.course.points>0);assert(rewind(s));assert.equal(s.course.points,0);assert.equal(s.me.t,0);assert(!rewind(s))
let r=newCourse(0);r.mines[0]={x:s.me.n[0].x,y:s.me.n[0].y}
trigger(s.me,null,r,'guard');pickup(s.me,r);assert(r.mines[0].used);assert.equal(r.hits,0)
r.mines[1]={x:s.me.n[0].x,y:s.me.n[0].y-150};trigger(s.me,null,r,'pulse');assert(r.mines[1].used)
let other=spawn(bp,genome(bp,rp),300,-1)
trigger(s.me,other,null,'field');assert(other.n[0].x<other.n[0].ox)
console.log(races,'course finishes,',duels,'arena combinations, recovery, pickups and rollback passed')
