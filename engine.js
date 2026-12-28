// 90 Hz Verlet / iterative distance constraints, in pixels. Positive y points down.
export const HZ=90, DT=1/HZ, TAU=Math.PI*2, GENERATION=18, HORIZON=5;
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const rnd32=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
export const radius=['core','joint','wheel','mace','jet','magnet'];
export const rad=k=>[32,15,33,30,23,23][k];
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const clone=a=>JSON.parse(JSON.stringify(a));
export const presets=[
 ['奔雷犬',[[96,-188,0],[-93,-181],[57,-112],[-61,-112],[174,-108],[128,-15],[-171,-102],[-125,-15],[-202,-225,3]],[[0,1],[1,3],[3,2],[2,0],[1,2],[0,4],[4,5],[1,6],[6,7],[1,8],[2,4,1],[2,5,1],[3,6,1],[3,7,1],[3,8,1]]],
 ['滚轮战车',[[66,-146,0],[-95,-144],[-137,-33,2],[90,-33,2],[185,-115,3]],[[0,1],[1,2],[0,3],[1,3],[2,3],[0,4],[3,4,1]]],
 ['弹簧虫',[[151,-110,0],[66,-15],[-25,-103],[-100,-15],[-195,-94],[-244,-15]],[[0,1],[1,2],[2,3],[3,4],[4,5],[0,2,1],[1,3,1],[2,4,1],[3,5,1]]],
 ['重锤蟹',[[0,-188,0],[-115,-127],[114,-127],[0,-60],[-165,-15],[165,-15],[-207,-222,3],[212,-221,3]],[[0,1],[0,2],[0,3],[1,3],[2,3],[1,4],[2,5],[1,6],[2,7],[3,4,1],[3,5,1],[0,6,1],[0,7,1]]],
 ['空白机体',[[0,-142,0]],[]],
 ['流星号',[[43,-142,0],[-124,-136,4],[-104,-33,2],[87,-33,2],[165,-78,5]],[[0,1],[1,2],[0,3],[1,3],[0,4],[3,4],[2,3,1]]],
 ['旋风螳螂',[[43,-188,0],[-70,-105],[-170,-48,4],[34,-33,2],[159,-138],[194,-36,3],[-87,-221,3]],[[0,1],[0,4],[1,2],[1,3],[0,3],[4,5],[1,6],[0,6,1],[2,3,1],[3,5,1]]]

];
export function blueprint(i){
 let [name,n,e]=presets[i];
 return {name,n:n.map(([x,y,k=1])=>({x,y,k})),e:e.map(([a,b,m=0])=>({a,b,m}))}
}
export function valid(bp){
 if(!bp||!Array.isArray(bp.n)||!Array.isArray(bp.e)||bp.n.length<1||bp.n.length>24||bp.e.length>48)return false;
 if(!bp.n.every(({x,y,k},i)=>Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x)<=500&&y>=-480&&y<=-rad(k)+.001&&[0,1,2,3,4,5].includes(k)&&(!i)===(k===0)))return false;
 const ids=new Set();
 return bp.e.every(({a,b,m})=>{
  let id=Math.min(a,b)*30+Math.max(a,b);
  if(ids.has(id)||!Number.isInteger(a)||!Number.isInteger(b)||!bp.n[a]||!bp.n[b]||distance(bp.n[a],bp.n[b])<26||![0,1].includes(m))return false;
  ids.add(id);return true
 })
}
export function connected(bp){
 let seen=new Set([0]);
 for(let p=0;p<bp.n.length;p++)for(let {a,b} of bp.e)if(seen.has(a)||seen.has(b)){seen.add(a);seen.add(b)}
 return seen.size===bp.n.length
}
export function net(bp){
 return bp.e.filter(e=>e.m).length+bp.n.filter(n=>n.k===2||n.k===4).length
}
// Each gene pair controls phase and amplitude, or wheel torque and pulse phase.
export function genome(bp,r=Math.random){
 return [r(),...Array.from({length:net(bp)*2},r)]
}
export function spawn(bp,g,x=0,dir=1){
 let j=1;
 const n=bp.n.map(p=>{
  let a=x+p.x*dir;
  return {x:a,y:p.y,ox:a,oy:p.y,k:p.k,r:rad(p.k),w:[.54,1,.74,.72,.88,.81][p.k],idx:p.k===2||p.k===4?(j+=2)-2:0,spin:0,ground:false}
 });
 let e=bp.e.map(({a,b,m})=>({a,b,m,len:distance(n[a],n[b]),idx:m?(j+=2)-2:0}));
 return {n,e,g,dir,t:0,x0:mean(n),hp:100,hit:0,heavy:0,boost:0,jump:0}
}
export function mean(n){let x=0;for(let p of n)x+=p.x;return x/n.length}
export function push(b,dx,dy){for(let p of b.n){p.ox-=dx;p.oy-=dy}}
export function floor(x,land){
 if(!land)return 0;
 const u=Math.max(0,x-225);
 if(land===1)return -u*.19;
 return -26*(1-Math.cos(u/63))-13*(1-Math.cos(u/26))
}
export function step(b,land=0,control=null){
 let {n,e,g,dir}=b,t=b.t++*DT,f=(.68+g[0]*1.94)*TAU*t;
 for(let p of n){
  let vx=clamp((p.x-p.ox)*.996,-16,16),vy=clamp((p.y-p.oy)*.996+.31,-16,16);
  p.ox=p.x;p.oy=p.y;p.x+=vx;p.y+=vy;p.ground=false;
  if(p.k===4){
   const q=p.idx;
   p.fire=control?.manual?control.b:Math.sin(f+g[q+1]*TAU)>.24;
   if(p.fire){
    p.x+=dir*(.38+1.5*g[q]);
    p.y-=.36
   }
  }else if(p.idx){
   let q=p.idx;
   p.drive=control?.manual?6*(control.b-control.a):dir*(g[q]*9-3)*(1+.26*Math.sin(f+TAU*g[q+1]));
   if(b.steer)p.drive=b.steer*(3.8+Math.abs(p.drive)*.41);
   p.spin+=p.drive/p.r
  }
 }
 for(let l of e){
  let k=l.idx;
  let wave=k?(control?.manual?((k%4===1?control.a:control.b)*1.6-.65):Math.sin(f+g[k]*TAU)*(.23+.77*g[k+1])):0;
  l.target=l.len*(1-wave*.33);
 }
 for(let k=0;k<5;k++){
  for(let h=0;h<e.length;h++){
   let l=e[k%2?h:e.length-1-h],a=n[l.a],p=n[l.b],x=p.x-a.x,y=p.y-a.y;
   let d=Math.sqrt(x*x+y*y)||.001;
   let force=(1-l.target/d)*(l.m?.35:.89)/(a.w+p.w);
   x*=force;y*=force;
   a.x+=x*a.w;a.y+=y*a.w;p.x-=x*p.w;p.y-=y*p.w
  }
  if(control?.grab){
   let {i,x,y}=control.grab,p=n[i];p.x+=clamp((x-p.x)*.12,-4,4);p.y+=clamp((y-p.y)*.12,-4,4)
  }
  for(let p of n){
   let base=floor(p.x,land)-p.r;
   if(p.y>=base){
    let depth=p.y-base;
    p.y=base;p.ground=true;
    let slip=p.x-p.ox-(p.drive||0);
    p.x-=clamp(slip*.8,-depth*1.44-.03,depth*1.44+.03);
    if(land)p.x+=clamp((floor(p.x+1,land)-floor(p.x-1,land))*.5,-.8,.8)*depth*.68
   }
  }
 }
 for(let p of n)if(p.ground)p.oy=p.y;
 if(b.hit)b.hit--;if(b.heavy)b.heavy--;if(b.jump)b.jump--;if(b.boost)b.boost--
}
// Cross-body collisions with damage scaled by closing speed, component type and attack state.
export function collide(a,b,out,scale=1){
 let best=[0,0],contact=null;
 for(let p of a.n)for(let q of b.n){
  let x=q.x-p.x,y=q.y-p.y,d2=x*x+y*y,r=p.r+q.r;
  if(d2>=r*r)continue;
  let d=Math.sqrt(d2)||.001; x/=d;y/=d;
  const v=(p.x-p.ox-q.x+q.ox)*x+(p.y-p.oy-q.y+q.oy)*y;
  let penetration=(r-d)*.52;
  function damage(bot,k){return (v>.5?2+Math.min(10,v*1.5):0)+(k===3?6:0)+(bot.heavy?13:0)}
  let u=damage(a,p.k),w=damage(b,q.k);
  if(!contact||u+w>best[0]+best[1]){best=[u,w];contact={x:p.x+x*p.r,y:p.y+y*p.r}}
  p.x-=x*penetration;p.y-=y*penetration;q.x+=x*penetration;q.y+=y*penetration;
  let imp=penetration-Math.max(0,v)*.61;
  p.ox-=x*imp;p.oy-=y*imp;q.ox+=x*imp;q.oy+=y*imp
 }
 if(contact){
  let side=mean(a.n)<mean(b.n)?1:-1;
  [b,a].forEach((target,i)=>{
   if(target.hit||target.shield||best[i]<3)return;
   let dmg=Math.round(best[i]*scale*(target.heavy?.32:1));target.hp=Math.max(0,target.hp-dmg);target.hit=36;
   push(target,(i?-1:1)*side*(1.1+dmg*.21),-1.8-dmg*.12);
   if(out)out(contact,dmg,i)
  })
 }
}
export function fitness(bp,g,land){
 const a=spawn(bp,g);
 let foe=land===3?spawn(blueprint(1),[.38,.6,.5,.6,.7,.3,.92],650,-1):null;
 const ground=foe?0:land;
 let avg=0,flips=0;
 for(let i=0;i<HORIZON*HZ;i++){
  step(a,ground);
  if(foe){step(foe);collide(a,foe)}
  if(i%15===0){
   avg+=mean(a.n)-a.x0;
   if(a.n[0].ground)flips++
  }
 }
 const travel=mean(a.n)-a.x0;
 let score=foe?(a.hp-foe.hp)*.1+clamp(travel,-250,450)/110:travel/100;
 return {score,fit:score+(foe?0:avg/15000)-flips*.009}
}
export function evolution(bp,land,seed=42,previous=null){
 const random=rnd32(seed),n=GENERATION;
 let pool=[],batch=[],generation=0;
 let first=previous?.g||genome(bp,random).map(()=>.5);
 function next(){
  let g;
  if(!generation&&!batch.length)g=first.slice();
  else if(!generation||batch.length>=n-2)g=genome(bp,random);
  else if(batch.length<2){batch.push(pool[batch.length]);return null}
  else{
   const parent=pool[Math.floor(random()**2*5)].g,other=pool[Math.floor(random()*4)].g;
   const rate=.07+random()*.27;
   g=parent.map((v,i)=>{let t=random()<.16?other[i]:v;return random()<.45?clamp(t+(random()-random())*rate,0,1):t});
   g[~~(random()*g.length)]=random()
  }
  const result={g,...fitness(bp,g,land)};
  if(!batch.length&&!generation)first=result;
  batch.push(result);
  if(batch.length!==n)return null;
  pool=batch.sort((a,b)=>b.fit-a.fit);batch=[];
  return {gen:++generation,best:pool[0],top:pool.slice(0,4),first}
 }
 return next
}

// First 8 simulation seconds have elastic safety rails. Then the same lines become ring-out zones.
export function arenaStep(a,b,drive,impact,rule=0){
 const dir=mean(a.n)<mean(b.n)?-1:1,gap=Math.abs(mean(a.n)-mean(b.n));
 push(a,drive*.25,0);push(b,dir*(gap>300?.082:.016),0);
 if(gap<385&&!b.boost&&b.t>105){push(b,dir*5.3,-1.7);b.heavy=22;b.boost=rule===2?102:222}
 if(rule===1){push(a,0,-.134);push(b,0,-.134)}
 step(a);step(b);collide(a,b,impact,.48);
 let open=a.t>=8*HZ;
 if(!open){
  for(let body of [a,b]){
   let x=mean(body.n),s=Math.sign(x);
   if(Math.abs(x)>480){
    let v=Math.abs(x)-480;
    for(let p of body.n){p.x-=s*v;p.ox=p.x+s*4.2}
    push(body,0,-2.3)
   }
  }
 }
 let lost=a.hp<=0||open&&Math.abs(mean(a.n))>555,won=b.hp<=0||open&&Math.abs(mean(b.n))>555;
 if(lost||won||a.t>=25*HZ)return won||lost?Number(won)-Number(lost):Math.sign(a.hp-b.hp);
 return null
}
