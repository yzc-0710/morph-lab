import {HZ,step,clamp,mean,distance,push,floor,rad} from './engine.js'
export const courses=[
 {name:'晴空跑道',land:0,meters:22,time:20,par:8,pads:[6,15],mines:[10,18],gems:[[3,88],[5,123],[8,150],[10,292],[13,98],[16,118],[18,296],[20,97]],tip:'踩蓝色踏板加速，跳过红雷'},
 {name:'浪谷矿场',land:2,meters:30,time:23,par:11,pads:[4,16,24],mines:[7,12,19,26],gems:[[3,70],[6,198],[9,100],[12,323],[14,95],[18,270],[21,91],[23,125],[26,325],[28,78]],tip:'波浪坡上高低错落，带磁铁吸取晶体'},
 {name:'逆风天梯',land:1,meters:34,time:26,par:14,pads:[5,13,20,29],mines:[8,12,17,22,25,31],gems:[[4,101],[7,172],[10,75],[12,216],[15,113],[17,288],[21,90],[24,272],[27,87],[31,300],[32,108]],tip:'持续逆风，推荐喷口和冲刺'}];
export const skills=[
 {key:'guard',name:'护盾',cd:3.6,desc:'1.3 秒免伤，安全碾过地雷'},
 {key:'pulse',name:'震波',cd:3,desc:'震开近敌，清除周围 4 米的雷'},
 {key:'field',name:'牵引',cd:3.8,desc:'吸收附近晶体，拉近敌人'},
 {key:'rewind',name:'回溯',cd:0,desc:'每局一次，倒回最多 2 秒'}
]
export const rules=['标准','低重力','极速冲撞']
export function newCourse(i){
 const l=courses[i],item=(x,h)=>({x:x*100,y:floor(x*100,l.land)-h,used:false});
 return {i,points:0,hits:0,pads:l.pads.map(x=>item(x,4)),mines:l.mines.map(x=>item(x,28)),gems:l.gems.map(([x,h])=>item(x,h))}
}
export function pickup(bot,course,effect=()=>{}){
 const n=bot.n;
 function take(list,check,fn){
  for(let p of list)if(!p.used&&check(p)){
   p.used=true;fn(p)
  }
 }
 take(course.gems,p=>n.some(q=>(bot.field||q.k===0||q.k===5)&&distance(p,q)<q.r+(bot.field?305:q.k===5?160:81)),p=>{
  course.points++;effect('gem',p)
 });
 take(course.pads,p=>n.some(q=>Math.abs(q.x-p.x)<56&&q.ground),p=>{
  push(bot,5,-1.8);bot.boost=0;effect('pad',p)
 });
 take(course.mines,p=>n.some(q=>distance(p,q)<q.r+26),p=>{
  if(bot.shield)effect('block',p);
  else{push(bot,-7,-5);course.hits++;bot.hit=36;effect('mine',p)}
 })
}
export function raceStep(a,r,drive,effect){
 let l=courses[r.i],x=mean(a.n)-a.x0;
 const v=x-r.lastX||0;
 r.lastX=x;
 // Cap the input acceleration at cruising speed. Momentum comes from ground contacts, jets and player boosts.
 if(a.resetTicks)a.resetTicks--;
 if(drive&&drive*v<6.2)push(a,drive*(v*drive<2.1?.58:.33),0);
 a.steer=drive;
 if(r.i===2)push(a,-.062,0);
 if(x< -205)push(a,.65,0);
 step(a,l.land);a.steer=0;pickup(a,r,effect);
 const progress=mean(a.n)-a.x0;
 let seconds=a.t/HZ+r.hits*1.5,finished=progress>=100*l.meters&&seconds<=l.time;
 if(!finished&&seconds<l.time)return null;
 const count=l.gems.length;
 return {finished,seconds,points:r.points,hits:r.hits,stars:finished?1+Number(seconds<=l.par)+Number(r.points>=Math.ceil(count*.75)):0}
}
export function trigger(a,b,r,key,emit=()=>{}){
 const x=mean(a.n),sign=b&&mean(b.n)<x?-1:1;
 if(key==='guard')a.shield=117;
 if(key==='field'){
  a.field=117;
  if(b)push(b,-sign*6,-3)
 }
 if(key==='pulse'){
  a.pulse=33;
  if(r)for(let p of r.mines)if(!p.used&&a.n.some(q=>distance(p,q)<400)){
   p.used=true;emit('clear',p)
  }
  if(b&&b.n.some(p=>a.n.some(q=>distance(p,q)<400))){
   push(b,sign*8,-5);b.hp=Math.max(0,b.hp-9);b.hit=30;emit('wave',b.n[0])
  }
 }
}
export function tickPowers(a,b){
 for(let k of ['shield','field','pulse'])if(a[k])a[k]--;
 if(b&&a.field&&Math.abs(mean(b.n)-mean(a.n))>185)push(b,Math.sign(mean(a.n)-mean(b.n))*.15,0)
}
export function dash(a,b,rule=0){
 const s=b&&mean(b.n)<mean(a.n)?-1:1;
 const jets=Math.min(2,a.n.filter(p=>p.k===4).length);
 push(a,(8+jets*1.6)*s,-2.1-jets*.63);a.heavy=29;a.boost=rule===2?66:166;
 if(b&&a.n.some(p=>p.k===5)&&Math.abs(mean(a.n)-mean(b.n))<520)push(b,-s*3,-1)
}
// Snapshots cover both bodies, clocks, pickups and cooldowns. The one-use charge lives outside history.
export function snapshot(st){
 return JSON.parse(JSON.stringify([st.me,st.foe,st.course,st.cds]))
}
export function rewind(st){
 const entry=st.tape[0];
 if(!entry||st.rewound||st.me.t-entry[0].t<18)return false;
 [st.me,st.foe,st.course,st.cds]=entry;
 st.tape=[];st.rewound=true;st.fx=[];return true
}

// Return to the blueprint around the current centre. No forward displacement or change to the run clock.
export function recover(a,bp,land){
 if(a.resetTicks)return false;
 const x=mean(a.n)-mean(bp.n);
 const lift=Math.min(...bp.n.map(q=>floor(x+q.x,land)-q.y-rad(q.k)),0)-60;
 a.n.forEach((p,i)=>{
  let q=bp.n[i];p.x=p.ox=x+q.x;p.y=p.oy=q.y+lift;p.ground=false
 });
 a.resetTicks=2*HZ;a.jump=12;a.heavy=0;
 return true
}
