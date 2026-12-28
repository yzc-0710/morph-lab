import {courses,skills,newCourse,trigger,rules,raceStep,rewind,snapshot,tickPowers,dash,recover} from './challenge.js'
import {arenaStep,blueprint,presets,step,spawn,collide,connected,valid,net,clamp,mean,rad,distance,clone,evolution,HZ,push,floor,GENERATION,HORIZON} from './engine.js'
import {view,thumbnail} from './art.js'
const $=id=>document.getElementById(id),world=$('world'),scene=view(world),footer=document.querySelector('footer'),sub=$('sub');
const art={
 flag:'<path d="M7 36V5m0 1q8-5 14 0t14 0v17q-8 5-14 0T7 23" fill="#ffb52f"/><path d="M7 12l8-1v7l-8 1m15-9v7l-7 1v-7m7 5 7 2v7l-7-2" fill="currentColor"/>',
 jet:'<path d="M10 13L5 6l14 2m-9 19-5 7 14-2" fill="#ff5947"/><path d="M9 13h17l10 7-10 7H9Z" fill="#a7e9ff"/><path d="M8 17L2 20l6 3" fill="#ff9c1a"/><circle cx="23" cy="20" r="4" fill="#2edfd5"/>',
 magnet:'<path d="M6 6h10v17a4 4 0 0 0 8 0V6h10v17a14 14 0 0 1-28 0Z" fill="#ff524f"/><path d="M6 6h10v8H6zm18 0h10v8H24z" fill="#a6fff2"/>',
 pulse:'<path d="M5 21h7l4-10 8 19 4-10h7"/><circle cx="20" cy="20" r="17"/>',
 guard:'<path d="M20 3Q29 9 35 8Q37 28 20 37Q3 28 5 8Q12 9 20 3Z" fill="#5ce8ee"/><path d="M20 10v18"/>',
 field:'<circle cx="20" cy="20" r="5" fill="#ffa336"/><path d="M9 9Q-2 20 9 31M31 9q11 11 0 22M14 6Q20 1 26 6m-12 28q6 5 12 0"/>',
 rewind:'<path d="M9 11A15 15 0 1 1 6 25M5 6l2 9 9-3m4 0v9l7 4"/>',
 build:'<path d="M10 5l6 6-5 5-6-6a9 9 0 0011 12l12 12 6-6-12-12A9 9 0 0010 5Z"/>',
 ai:'<path d="M6 4C6 21 34 19 34 36M34 4C34 21 6 19 6 36M8 10h24M10 29h20M15 15h10M15 24h10"/>',
 sword:'<path d="M5 5l7 2 19 19-5 5L7 12zM23 33l10-10m-5 6 6 6M35 5l-7 2-5 6 5 5 5-6zM13 23l-5 5 5 5 5-5m-1 6L6 23m5 6-6 6"/>',
 archive:'<path d="M4 12h32v22H4zM3 6h34v7H3zM16 20h8"/>',
 undo:'<path d="M6 14h18a10 10 0 0 1 0 20h-8M14 6l-8 8 8 8"/>',
 redo:'<path d="M34 14H16a10 10 0 0 0 0 20h8M26 6l8 8-8 8"/>',
 bin:'<path d="M5 10h30M15 9V5h10v4M9 11l2 23h18l2-23M17 16v12m6-12v12"/>',
 hand:'<path fill="#fff" d="M9 23V12q0-5 5-3V6q2-5 6-1v3q4-4 6 1v3q5-3 6 3v11q0 11-12 11-8 0-12-6L3 21q1-6 6 2Z"/><path d="M14 9v10m6-11v10m6-6v7"/>',
 bone:'<path d="M9 24L24 9l7 7-15 15Z" fill="#8ca2b3"/><circle cx="29" cy="11" r="7" fill="#ffbb29"/><circle cx="11" cy="29" r="7" fill="#ffbb29"/>',
 muscle:'<path d="M6 33L33 6" stroke-width="7"/><path d="M4 28l9 8M27 4l9 9M9 22l9 9M14 17l9 9M19 12l9 9M24 7l9 9" stroke-width="5"/><path d="M9 22l9 9M14 17l9 9M19 12l9 9M24 7l9 9" stroke="#ff5751" stroke-width="3"/>',
 wheel:'<circle cx="20" cy="20" r="16" fill="#465f76"/><circle cx="20" cy="20" r="10" fill="#ffbd27"/><circle cx="20" cy="20" r="4" fill="#fff"/>',
 mace:'<path d="M20 2l5 7 9-3-2 9 6 5-7 5 2 9-9-3-4 7-5-7-9 3 3-9-7-5 7-5-3-9 9 3Z" fill="#8ba6b8"/><circle cx="20" cy="20" r="7" fill="#ffbc27"/>',
 erase:'<path d="M4 23L21 5q3-3 6 0l8 8q2 2 0 5L19 35h-6L4 26q-1-1 0-3Z" fill="#ff8c85"/><path d="M11 16l14 13-6 6h-6l-9-9v-3Z" fill="#fff"/><path d="M17 35h19"/>',
 play:'<path d="M9 5v30l26-15Z" fill="currentColor"/>',
 pause:'<path d="M12 6v28m16-28v28" stroke-width="8"/>',
 reset:'<path d="M6 20a14 14 0 1 0 4-10L6 14m0-10v10h10"/>',
 box:'<path d="M20 3L4 11v18l16 8 16-8V11ZM4 11l16 9 16-9M20 20v17M12 7l16 9"/>',
 jump:'<path d="M4 34h32M8 25Q8 6 20 6t12 19"/><circle cx="20" cy="6" r="4" fill="currentColor"/>',
 dash:'<path d="M25 3L7 22h11l-3 15 18-21H22Z" fill="#fff3a1"/>'
}
const icon=k=>art[k]?`<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${art[k]}</svg>`:'';
const btn=(id,key,label,cls='',title='')=>`<button id="${id}" class="${cls}" ${title?'title="'+title+'" aria-label="'+title+'"':''}>${icon(key)}${label}</button>`;
const modes=['edit','train','race','battle'],toolnames=['移动','骨架','肌肉','车轮','刺锤','喷口','磁铁','拆除'],toolicons=['hand','bone','muscle','wheel','mace','jet','magnet','erase'];
const tips=['拖动任意关节改造机体，或选择下方零件开始拼装','从关节向外拉出骨架，或连接两个关节','拖出红色肌肉，连接已有两点可替换骨架','点关节换车轮，或从关节拖出带轮的骨架','点关节装刺锤，或拖出一根带锤的摆臂','装到关节上，周期喷气提高速度，冲撞时额外推进','吸取附近晶体，近距离冲撞时拉近敌人','点击拆掉连杆或关节，再点车轮或刺锤可拆下配件'];
const st={mode:'edit',tool:0,bp:blueprint(0),land:0,hover:-1,hoverE:-1,fx:[],drag:null,grab:null,manual:false,a:0,b:0,paused:false};
let history=[],future=[],champ=null,task=null,latest=null,chart=[],enemyIndex=0,battleEnd='',pointer=null,toastTimer,frame=0,lag=0,turnTime=0,nextGen=0,seed=42;
const terrain=['草原','陡坡','波浪坡','格斗训练'];
let audio,muted=false;
function sfx(kind){
 if(muted)return;
 try{
  audio??=new AudioContext();
  if(audio.state==='suspended')audio.resume();
  const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();
  const [a,b,d,v]=({bolt:[900,270,.066,.08],jump:[140,570,.15,.08],dash:[225,42,.21,.17],impact:[123,24,.15,.2],finish:[320,1330,.26,.08]})[kind];
  o.type=kind==='impact'?'sawtooth':'triangle';o.frequency.value=a;o.frequency.exponentialRampToValueAtTime(b,t+d);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g).connect(audio.destination);o.start();o.stop(t+d)
 }catch{}
}
function impact(p,dmg,i){burst(p,17,i?'#ff8564':'#ffd640','−'+dmg);sfx('impact')}
$('sound').onclick=()=>{
 muted=!muted;$('wave').setAttribute('d',muted?'M16 10l5 5m0-5-5 5':'M16 8q4 4 0 8M19 5q7 7 0 14');
 $('sound').setAttribute('aria-pressed',!muted);sfx('bolt')
};
$('archive').innerHTML=icon('archive')+'仓库';
$('nav').innerHTML=modes.map((id,i)=>btn(id,['build','ai','flag','sword'][i],['造物台','AI 进化','闯关','角斗场'][i])).join('');
function toast(s){
 clearTimeout(toastTimer);$('toast').textContent=s;$('toast').style.display='block';
 toastTimer=setTimeout(()=>$('toast').style.display='none',2400)
}
function dialog(html){resetHold();$('content').innerHTML=html;if(!$('modal').open)$('modal').showModal()}
function close(){$('modal').close();frame=performance.now()}
$('close').onclick=close;
$('guide').onclick=()=>dialog(`<h2>第一次造机械兽</h2>
<p><b>拼装</b>　拖动关节改变形状。选骨架或肌肉，从关节拖到空处长出新肢体，也可以连接已有两点。红色肌肉能伸缩，轮子能驱动。刺锤碰撞有额外伤害。喷口可进化喷射节奏，磁铁提高采集范围。</p>
<p><b>试跑</b>　抓住机体可以扔出去。切换手动，交替按 A、D 控制两组肌肉，轮子随之反转、正转。空格跳跃。单独一根受限的肌肉可能带不动身体。</p>
<p><b>进化</b>　每代有 18 个候选动作，在同一场地模拟 5 秒，留下优胜者再变异。测距按所有关节的平均位移计算。影子代表本轮训练开始时的步态。格斗训练还会考虑双方失血差。改造后需要重新训练。</p>
<p><b>闯关</b>　D 前进，A 后退，空格跳跃，J 冲撞，R 原地扶正，K、L 施放选好的技能。让核心或磁铁靠近晶体，在时限内穿过终点。蓝色踏板可加速并刷新冲撞，每次触雷增加 1.5 秒。挑战每关的速度星和采集星。</p>
<p><b>对战</b>　25 秒内击倒敌人或将其推出警戒线。按住 A、D 左右助推，空格跳跃，J 冲撞。前 8 秒护栏会把你弹回，之后出界即输。刺锤增加伤害，冲撞期间还可减伤。时间到看剩余生命值。</p>`)
function shelf(){
 try{const a=JSON.parse(localStorage.getItem('morph-lab1')||'[]');return a.filter(s=>valid(s.bp)&&(!s.champ||s.champ.g.length===net(s.bp)*2+1&&s.champ.g.every(v=>v>=0&&v<=1))).slice(0,8)}catch{return []}
}
function persist(a){
 try{localStorage.setItem('morph-lab1',JSON.stringify(a));return true}catch{return false}
}
function safe(x){return String(x).replace(/[&<>"']/g,a=>'&#'+a.charCodeAt(0)+';')}
$('archive').onclick=function archive(){
 let records=shelf();
 dialog(`<h2>我的仓库</h2><p class="note">存储在这台设备，最多 8 台。存档包含结构和当前最优动作。</p><div class="row"><input id="label" aria-label="机体名称" maxlength="12" value="${safe(st.bp.name)}">${btn('keep','archive','存入仓库','cta')}</div><div id="info"></div>`+
 records.map(({bp,champ:g},i)=>`<div class="row saved"><b>${safe(bp.name)}<br><small>${bp.n.length} 关节 · ${g?'第 '+g.gen+' 代':'未训练'}</small></b>${btn('use'+i,'','载入')}${btn('drop'+i,'bin','','','删除存档 '+(i+1))}</div>`).join(''));
 $('keep').onclick=()=>{
  if(records.length>=8){$('info').textContent='仓库满了，请先删除一个存档';return}
  st.bp.name=$('label').value.trim()||'机械兽';
  records.unshift({bp:clone(st.bp),champ:clone(champ)});
  if(persist(records)){close();toast('已存入本机仓库');if(st.mode==='edit')editUI()}else $('info').textContent='浏览器未允许本地存储'
 };
 records.forEach((r,i)=>{
  $('use'+i).onclick=()=>{close();remember();st.bp=r.bp;champ=r.champ;enter('edit')};
  $('drop'+i).onclick=()=>{
   let b=$('drop'+i);if(b.textContent!=='确认'){b.textContent='确认';return}
   records.splice(i,1);if(persist(records))archive()
  }
 })
};
function remember(){history.push({bp:clone(st.bp),champ:clone(champ)});if(history.length>50)history.shift();future=[]}
function change(bp){
 if(!valid(bp)){toast('关节太近或数量已达上限');return}
 sfx('bolt');remember();st.bp=bp;champ=null;editUI()
}
function back(from,to){
 if(!from.length)return;
 to.push({bp:clone(st.bp),champ:clone(champ)});
 let v=from.pop();st.bp=v.bp;champ=v.champ;editUI()
}
function choose(){
 dialog('<h2>选择原型</h2><div class="cards">'+[0,1,2,3,5,6].map(i=>`<button id="model${i}"><canvas width="360" height="175" id="pic${i}"></canvas>${presets[i][0]}<small>${['四肢协调 · 适合改装','双轮驱动 · 速度突出','交替收缩 · 可翻滚','双锤摆动 · 近战强','','喷口磁铁 · 抢晶体','喷气双锤 · 高爆发'][i]}</small></button>`).join('')+'</div>'+btn('blank','build','从核心开始'));
 for(let i of [0,1,2,3,5,6]){
  thumbnail($('pic'+i),blueprint(i));$('model'+i).onclick=()=>{close();change(blueprint(i));selectTool(0)}
 }
 $('blank').onclick=()=>{close();change(blueprint(4));selectTool(1)}
}
function selectTool(i){
 st.tool=i;st.hover=st.hoverE=-1;
 toolnames.forEach((_,j)=>{$('tool'+j).classList.toggle('selected',j===i);$('tool'+j).setAttribute('aria-pressed',i===j)});
 $('tip').textContent=tips[i];world.style.cursor=i===0?'grab':'crosshair'
}
function editUI(){
 let bp=st.bp;
 sub.innerHTML=`<div class="row">${btn('pick','box',safe(bp.name)+' ▾')}<span class="label">${bp.n.length} 关节 · ${bp.e.filter(e=>e.m).length} 肌肉${champ?' · 第 '+champ.gen+' 代':''}</span><button aria-label="切换涂装" title="切换涂装" id="dye"><i style="background:${paintSet[st.bp.paint||0]}"></i></button>${btn('undo','undo','','','撤销')}${btn('redo','redo','','','重做')}${btn('clean','bin','','','只留核心')}</div>`;
 footer.innerHTML=`<div class="tip" id="tip"></div><div class="bar build">${toolnames.map((n,i)=>btn('tool'+i,toolicons[i],n)).join('')}<div class="sep"></div>${btn('try','play','试跑','cta')}${btn('grow','ai','开始进化','orange')}</div>`;
 $('dye').onclick=()=>{remember();st.bp.paint=((st.bp.paint||0)+1)%paintSet.length;sfx('bolt');editUI()};
 $('undo').disabled=!history.length;$('redo').disabled=!future.length;
 $('undo').onclick=()=>back(history,future);$('redo').onclick=()=>back(future,history);
 $('clean').onclick=()=>{change(blueprint(4));selectTool(1)};$('pick').onclick=choose;
 $('try').onclick=()=>enter('test');$('grow').onclick=()=>enter('train');
 toolnames.forEach((_,i)=>$('tool'+i).onclick=()=>selectTool(i));selectTool(st.tool);scene.resize()
}
function nearest(p,points){
 let idx=-1,best=Infinity;
 points.forEach((q,i)=>{let d=distance(p,q);if(d<best&&d<Math.max(rad(q.k)+10,21/scene.scale())){best=d;idx=i}});
 return idx
}
function edge(p){
 let idx=-1,best=Math.max(12/scene.scale(),13);
 st.bp.e.forEach(({a,b},i)=>{
  let A=st.bp.n[a],B=st.bp.n[b],dx=B.x-A.x,dy=B.y-A.y;
  let u=clamp(((p.x-A.x)*dx+(p.y-A.y)*dy)/(dx*dx+dy*dy),0,1);
  let d=Math.hypot(p.x-A.x-u*dx,p.y-A.y-u*dy);
  if(d<best){idx=i;best=d}
 });return idx
}
function point(e){return scene.coord(e.clientX,e.clientY)}
function adjusted(p,k){
 let side=Math.min(480,(world.clientWidth*.5-8)/scene.scale()-rad(k));
 return {x:Math.round(clamp(p.x,-side,side)),y:Math.round(clamp(p.y,-450,-rad(k))),k}
}
function erase(i,j){
 let bp=clone(st.bp);
 if(i===0){toast('核心要保留，拖动它可以换位置');return}
 if(i>=0){
  if(bp.n[i].k>1)bp.n[i].k=1;
  else{bp.n.splice(i,1);bp.e=bp.e.filter(e=>e.a!==i&&e.b!==i).map(e=>({...e,a:e.a-(e.a>i),b:e.b-(e.b>i)}))}
 }else if(j>=0)bp.e.splice(j,1);else return;
 change(bp)
}
world.onpointerdown=e=>{
 if(pointer!==null||e.button!==0||st.paused||battleEnd)return;
 let p=point(e),editing=st.mode==='edit',i=nearest(p,editing?st.bp.n:st.me.n);
 if(!editing&&st.mode!=='test'){if(['battle','race'].includes(st.mode))ability('attack');return}
 if(editing&&st.tool===7){erase(i,edge(p));return}
 if(i<0&&(!editing||!st.tool)){if(editing)toast('拖动圆形关节，或选「骨架」开始搭建');return}
 pointer=e.pointerId;world.setPointerCapture(pointer);
 if(!editing){st.assisted=true;st.grab={i,...p};return}
 let k=st.tool>=3?st.tool-1:1;
 let d=st.drag={i,p:adjusted(p,k),origin:p,before:clone(st.bp)};
 if(st.tool)d.start=i<0?adjusted(p,1):st.bp.n[i]
};
world.onpointermove=e=>{
 let p=point(e),d=st.drag;
 if(st.mode==='edit'){
  st.hover=nearest(p,st.bp.n);st.hoverE=st.hover<0?edge(p):-1;
  if(d&&pointer===e.pointerId){
   d.p=adjusted(p,d.p.k);
   if(!st.tool){
    let q=d.before.n[d.i];st.bp.n[d.i]=adjusted({x:q.x+p.x-d.origin.x,y:q.y+p.y-d.origin.y},q.k)
   }else if(st.hover>=0&&st.hover!==d.i)d.p=st.bp.n[st.hover]
  }
 }else if(st.grab&&pointer===e.pointerId){st.grab.x=p.x;st.grab.y=p.y}
};
function finish(e,cancel=false){
 if(pointer!==e.pointerId)return;
 let d=st.drag;pointer=null;st.drag=null;st.grab=null;
 if(!d)return;
 let bp=clone(st.bp);st.bp=d.before;
 if(cancel)return;
 if(st.tool===0){if(distance(d.origin,point(e))>2)change(bp);return}
 let j=nearest(point(e),bp.n),k=d.p.k,a=d.i;
 if(distance(d.origin,point(e))<Math.max(10,7/scene.scale())){
  if(a>0&&k>1){bp.n[a]=adjusted(bp.n[a],k);change(bp)}
  else if(a<0&&edge(point(e))>=0&&st.tool<=2){bp.e[edge(point(e))].m=st.tool-1;change(bp)}
  else toast('从关节按住向外拖，松手装上零件');
  return
 }
 if(a<0){a=bp.n.length;bp.n.push(d.start)}
 if(j<0){j=bp.n.length;bp.n.push(adjusted(point(e),k))}
 if(a===j)return;
 if(k>1&&j>0)bp.n[j]=adjusted(bp.n[j],k);
 let old=bp.e.find(l=>l.a===a&&l.b===j||l.a===j&&l.b===a);
 if(old)old.m=+(st.tool===2);else bp.e.push({a,b:j,m:+(st.tool===2)});
 change(bp)
}
world.onpointerup=e=>finish(e);
world.onlostpointercapture=e=>finish(e,true);
world.onpointerleave=()=>{st.hover=st.hoverE=-1};

function resetHold(){
 st.a=st.b=0;st.grab=null;document.querySelectorAll('.down').forEach(b=>b.classList.remove('down'))
}
function hold(id,key){
 const el=$(id);
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);el.classList.add('down');st[key]=1};
 el.onlostpointercapture=()=>{el.classList.remove('down');st[key]=0}
}
function ability(type){
 if(st.paused||battleEnd)return;
 let b=st.me;st.ready=false;
 if(type==='jump'&&!b.jump&&b.n.some(p=>p.ground||p.y>-p.r-16+floor(p.x,st.land))){
  st.assisted=true;sfx('jump');push(b,0,-9.3);b.jump=72;burst(b.n[0],12,'#fff2a1')
 }
 if(type==='attack'&&!b.boost){
  sfx('dash');dash(b,st.foe,st.mode==='battle'?activeRule:0);burst(b.n[0],16,'#ffae50')
 }
}
const selectLand=(val,all=false)=>`<select id="land" aria-label="选择场地">${terrain.slice(0,all?4:3).map((t,i)=>`<option value="${i}" ${val===i?'selected':''}>${t}</option>`).join('')}</select>`;
function testUI(){
 sub.innerHTML=`<div class="row">${selectLand(st.land)}<div class="stats" id="dist">0 m</div>${btn('manual','hand',st.manual?'切回 AI':'手动接管')}</div>`;
 footer.innerHTML=`<div id="tip" class="tip">${st.manual?'按住 A 或 D 收缩不同肌群，交替发力':'挑战 10 米 · 可抓住关节把它抛起来'}</div>
 <div class="bar play">${btn('a','','A<small>一组</small>')}${btn('b','','D<small>二组</small>')}${btn('jump','jump','跳跃','cta')}${btn('reset','reset','复位')}${btn('stop','pause','暂停')}${btn('back','build','改装')}</div>`;
 $('land').onchange=e=>{st.land=+e.target.value;enter('test')};
 $('manual').onclick=()=>{st.manual=!st.manual;st.assisted=true;resetHold();testUI();status()};
 for(let k of ['a','b']){hold(k,k);$(k).addEventListener('pointerdown',()=>takeOver())}
 $('back').onclick=()=>enter('edit');$('reset').onclick=()=>enter('test');$('jump').onclick=()=>ability('jump');
 pauseUI()
}
function takeOver(){
 if(st.manual||st.mode!=='test')return;
 st.manual=true;st.assisted=true;$('manual').innerHTML=icon('hand')+'切回 AI';$('tip').textContent='按住 A 或 D 收缩不同肌群，交替发力'
}
function pauseUI(){
 function update(){$('stop').innerHTML=st.paused?icon('play')+'继续':icon('pause')+'暂停'}
 $('stop').onclick=()=>{st.paused=!st.paused;resetHold();update()};update()
}
let courseIndex=0,rule=0,slots=[0,1],activeRule=0;
const paintSet=['#ffb328','#00d9d3','#b991ff','#a6e858','#f7fbff'];
function localData(k,fallback){
 try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}
}
function writeLocal(k,v){
 try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}
}
let oldSlots=localData('morph-skills',[]);
if(Array.isArray(oldSlots)&&oldSlots.length===2&&new Set(oldSlots).size===2&&oldSlots.every(i=>Number.isInteger(i)&&skills[i]))slots=oldSlots;
const bestRuns=localData('morph-runs1',{});
function stars(n){return '★'.repeat(n)+'☆'.repeat(3-n)}
function rally(){
 let rec=bestRuns[courseIndex],l=courses[courseIndex];
 return `<div class="tracks">${courses.map((l,i)=>`<button class="track ${i===courseIndex?'chosen':''}" id="track${i}"><span>${l.name}</span><small>${l.meters} m　${l.time} 秒</small><b>${stars(bestRuns[i]?.stars||0)}</b></button>`).join('')}</div>
 <div class="targets">${l.tip}<br>完赛 1 星 · ${l.par} 秒内 +1 · 收集 ${Math.ceil(l.gems.length*.75)} / ${l.gems.length} 颗 +1${rec?'<br>最快 '+Number(rec.time).toFixed(2)+' 秒':''}</div>`
}
function setupRun(mode){
 const race=mode==='race';
 let selected=slots.slice(),ci=courseIndex,rr=rule,enemy=enemyIndex;
 function menu(){
  dialog(`<h2>${race?'夺芯挑战':'角斗场'}</h2>
  ${race?rally():`<div class="opponents">${[0,1,2,3,5,6].map(i=>`<button id="vs${i}" class="${i===enemyIndex?'chosen':''}"><canvas id="bot${i}" width="208" height="100"></canvas>${presets[i][0]}</button>`).join('')}</div>
  <div class="rule">${rules.map((v,i)=>btn('rule'+i,'',v,i===rule?'chosen':'')).join('')}</div>
  <div class="targets">${['前 8 秒有护栏，之后可将对手推出红线','双方重力减轻，跳起来躲开冲撞','双方冲撞冷却大幅缩短，抢先出手'][rule]}</div>`}
  <div class="kitTitle"><b>随身技能 · 选两个</b><small>点已选技能可卸下</small></div>
  <div class="abilities">${skills.map(({key,name,desc},i)=>`<button id="kit${i}">${icon(key)}<span>${name}<small>${desc}</small></span><kbd></kbd></button>`).join('')}</div>
  <div class="row">${btn('go','play',race?'进入赛道':'上场对战','orange')}${btn('changeBot','build','改装机体')}</div>`);
  function refresh(){
   skills.forEach((s,i)=>{
    let b=$('kit'+i),j=selected.indexOf(i);
    b.classList.toggle('chosen',j>=0);b.setAttribute('aria-pressed',j>=0);b.querySelector('kbd').textContent=j<0?'+':'KL'[j];
   });
   $('go').disabled=selected.length!==2
  }
  refresh();
  skills.forEach((s,i)=>$('kit'+i).onclick=()=>{
   if(selected.includes(i))selected=selected.filter(n=>n!==i);
   else{if(selected.length===2)selected.shift();selected.push(i)}
   refresh();sfx('bolt')
  });
  if(race)courses.forEach((l,i)=>$('track'+i).onclick=()=>{courseIndex=i;menu()});
  else{
   [0,1,2,3,5,6].forEach(i=>{thumbnail($('bot'+i),blueprint(i),'#ff7560');$('vs'+i).onclick=()=>{enemyIndex=i;menu()}});
   rules.forEach((s,i)=>$('rule'+i).onclick=()=>{rule=i;menu()})
  }
  $('go').onclick=()=>{
   slots=selected.slice();writeLocal('morph-skills',slots);
   $('modal').onclose=null;close();enter(mode)
  };
  $('changeBot').onclick=()=>{$('modal').onclose=null;close();enter('edit')}
 }
 menu();
 $('modal').onclose=()=>{courseIndex=ci;rule=rr;enemyIndex=enemy;$('modal').onclose=null}
}
function actionUI(race){
 const help=race?'按住 D 向右跑 · 触雷罚时 1.5 秒 · 核心或磁铁收集晶体':'A / D 助推 · 空格跳跃 · J 冲撞 · K / L 技能';
 footer.innerHTML=`<div id="actionHint" class="tip">${help}</div>
 <div class="bar play active">
 ${btn('a','','A<small>向左</small>')}${btn('b','','D<small>向右</small>')}
 ${btn('jump','jump','跳跃','cta')}${btn('attack','dash','冲撞','coral')}
 ${slots.map((id,i)=>btn('skill'+i,skills[id].key,'<span>'+skills[id].name+'</span><kbd>'+'KL'[i]+'</kbd>','power')).join('')}
 ${btn('switchGame',race?'flag':'sword',race?'选关':'备战')}${btn('stop','pause','暂停')}</div>`;
 for(let k of ['a','b']){hold(k,k);$(k).addEventListener('pointerdown',()=>{if(!st.paused)st.ready=false})}
 $('jump').onclick=()=>ability('jump');$('attack').onclick=()=>ability('attack');
 slots.forEach((v,i)=>$('skill'+i).onclick=()=>cast(i));
 $('switchGame').onclick=()=>setupRun(st.mode);
 pauseUI()
}
function rightBot(){
 if(st.paused||battleEnd||st.mode!=='race'||st.ready)return;
 if(recover(st.me,st.bp,st.land)){burst(st.me.n[0],14,'#5bffee','扶正');sfx('bolt')}
}
function raceUI(){
 const l=courses[st.course.i];
 sub.innerHTML=`<div class="raceHud"><span>${l.name}<small id="road"></small></span><div class="meter"><i id="roadFill"></i></div><b id="clock"></b><b id="gemCount"></b></div>${btn("upright","reset","扶正 R")}`;
 $('upright').onclick=rightBot;actionUI(true)
}
function fightUI(){
 sub.innerHTML=`<div class="duel"><div class="team"><span>你的机体 <b id="hp0"></b></span><i><b id="life0"></b></i></div><div class="time" id="time">25</div><div class="team"><span>${presets[enemyIndex][0]} <b id="hp1"></b></span><i><b id="life1"></b></i></div></div>`;
 actionUI(false)
}
function rivals(){setupRun('battle')}
function effect(type,p){
 const [color,msg]=({gem:['#61fff7','+1'],pad:['#8efaff','加速'],mine:['#fc6a41','+1.5 s'],block:['#56f6ff','格挡'],clear:['#ffb338','清除'],wave:['#ff7c42','−9']})[type];
 burst(p,12,color,msg);sfx(type==='mine'||type==='wave'?'impact':type==='gem'?'bolt':'dash')
}
function cast(i){
 if(st.paused||battleEnd||!['battle','race'].includes(st.mode))return;
 let skill=skills[slots[i]];
 if(st.cds[i]>0)return;
 if(skill.key==='rewind'){
  if(!rewind(st)){toast(st.rewound?'本局已回溯':'先行动一小段时间再回溯');return}
  lag=0;scene.draw(st,turnTime,true);toast('时间回溯 · 改变下一步');sfx('finish');status();return
 }
 st.ready=false;trigger(st.me,st.foe,st.course,skill.key,effect);st.cds[i]=Math.round(skill.cd*HZ);
 sfx('jump');burst(st.me.n[0],9,'#4bfff3',skill.name);status()
}
function powersUI(){
 let a=st.me;
 if(st.ready){$('actionHint').textContent='按方向键或点场地开局 · 空格跳跃 · J 冲撞 · K / L 技能'}
 else if(st.mode==='race')$('actionHint').textContent='按住 D 向右跑 · 触雷罚时 1.5 秒 · 核心或磁铁收集晶体';
 else $('actionHint').textContent=rules[activeRule]+' · '+(a.t<8*HZ?'护栏剩 '+Math.ceil(8-a.t/HZ)+' 秒':'出界即负')+' · 冲撞时减伤';
 $('attack').disabled=!!a.boost;$('attack').innerHTML=icon('dash')+(a.boost?(a.boost/HZ).toFixed(1)+'s':'冲撞');
 $('jump').disabled=!!a.jump;
 slots.forEach((k,i)=>{
  let el=$('skill'+i),s=skills[k],spent=s.key==='rewind'&&st.rewound;
  el.disabled=spent||!!st.cds[i];
  el.querySelector('span').textContent=spent?'已用':st.cds[i]?(st.cds[i]/HZ).toFixed(1)+'s':s.name;
  el.style.setProperty('--ready',(spent?0:1-st.cds[i]/(HZ*s.cd||1))*100+'%')
 });
 if(st.mode==='race'){
  const r=st.course,l=courses[r.i],x=Math.max(0,mean(a.n)-a.x0)/100;
  $('upright').disabled=!!a.resetTicks||st.ready;
  $('upright').textContent=a.resetTicks?'扶正 '+(a.resetTicks/HZ).toFixed(1)+'s':'扶正 R';
  if(a.n[0].ground&&!a.resetTicks)$('actionHint').textContent='翻车了？按 R 扶正，保留进度';
  $('road').textContent=x.toFixed(1)+' / '+l.meters+' m';
  $('roadFill').style.width=Math.min(100,x/l.meters*100)+'%';
  $('clock').textContent=Math.max(0,l.time-a.t/HZ-r.hits*1.5).toFixed(1)+'s';
  $('gemCount').textContent='◆ '+r.points+'/'+l.gems.length
 }
}
function raceResults(){
 let r=st.result,c=courses[st.course.i];
 dialog(`<h2>${battleEnd}</h2><div class="stars">${stars(r.stars)}</div>
 <p class="note">${c.name}　·　${r.seconds.toFixed(2)} 秒（含罚时）<br>晶体 ${r.points} / ${c.gems.length}　·　触雷 ${r.hits} 次</p>
 <p class="targets">${r.finished?(r.stars===3?'三星完成！试试换一台机体刷新纪录。':r.seconds>c.par?'在 '+c.par+' 秒内冲线可拿速度星':'再拿 '+(Math.ceil(c.gems.length*.75)-r.points)+' 颗晶体就能三星'):'试试装上喷口，按住 D 并用震波清雷。'}</p>
 <div class="row">${btn('again','reset','再跑一次','orange')}${btn('more','flag',r.finished&&st.course.i<2?'下一关':'选关')}${btn('fix','build','改装')}</div>`);
 $('again').onclick=()=>{courseIndex=st.course.i;enter('race')};
 $('more').onclick=()=>{courseIndex=Math.min(st.course.i+Number(r.finished),2);setupRun('race')};
 $('fix').onclick=()=>enter('edit')
}
function updateGame(a,b){
 if(a.t%9===0&&!st.rewound&&slots.includes(3)){
  st.tape.push(snapshot(st));if(st.tape.length>20)st.tape.shift()
 }
 st.cds=st.cds.map(x=>Math.max(0,x-1));tickPowers(a,b);
 if(st.mode==='race'){
  let r=raceStep(a,st.course,st.b-st.a,effect);
  if(r){
   st.result=r;battleEnd=r.finished?'冲线成功':'时间到';
   if(r.finished){
    let i=st.course.i,old=bestRuns[i];bestRuns[i]={time:Math.min(old?.time??Infinity,r.seconds),stars:Math.max(old?.stars||0,r.stars)};
    if(!writeLocal('morph-runs1',bestRuns))toast('本机无法保存纪录');
    sfx('finish')
   }
   raceResults()
  }
 }
}
function results(){
 dialog(`<h2>${battleEnd}</h2><p class="note">剩余生命　你 ${st.me.hp}　·　对手 ${st.foe.hp}<br>${Math.abs(mean(st.me.n))>555||Math.abs(mean(st.foe.n))>555?'机体中心越过警戒线':'本场用时 '+(st.me.t/HZ).toFixed(1)+' 秒'}</p>
 <div class="row">${btn('again','sword','再战','orange')}${btn('switch','','换对手')}${btn('rebuild','build','改装')}</div>${btn('fightTrain','ai','进化格斗动作','cta')}`);
 $('again').onclick=()=>{close();enter('battle')};$('switch').onclick=rivals;
 $('rebuild').onclick=()=>{close();enter('edit')};$('fightTrain').onclick=()=>{close();st.land=3;enter('train')}
}
function trainUI(){
 sub.innerHTML=`<div class="stats"><span><small>进化代数</small><b id="num">0</b> 代</span><span><small>${st.land===3?'最佳战斗分':'最佳位移'}</small><b id="best">…</b></span><canvas id="chart" width="280" height="84"></canvas>${selectLand(st.land,true)}</div>`;
 footer.innerHTML=`<div id="tip" class="tip">每代 18 组动作 · 模拟中</div><div class="bar play">${btn('stop','pause','暂停')}${btn('watch','reset','看最新')}${btn('test','hand','接管','cta')}${btn('fight','sword','去对战','orange')}${btn('back','build','改装')}</div>`;
 $('land').onchange=e=>{st.land=+e.target.value;enter('train')};
 $('back').onclick=()=>enter('edit');$('test').onclick=()=>enter('test');$('fight').onclick=()=>setupRun('battle');$('watch').onclick=()=>{watch();if(st.paused)$('stop').click()};
 pauseUI()
}
function watch(){
 let g=latest?.best.g||champ?.g||base(st.bp);
 st.me=spawn(st.bp,g);
 st.ghost=st.land===3?null:spawn(st.bp,latest?.first.g||g);
 st.foe=st.land===3?spawn(blueprint(1),[.38,.6,.5,.6,.7,.3,.92],650,-1):null;
 st.shown=latest?.gen||0;
 if(st.mode==='train'){
  let s=st.land===3?'对抗固定战车':latest?'初始影子 '+latest.first.score.toFixed(1)+' m':'浅色为初始步态';
  $('tip').textContent=st.shown===100?'100 代训练完成 · 已装载获胜动作，可接管或对战':'演示第 '+st.shown+' 代 · '+s+' · 每轮 5 秒'
 }
 scene.draw(st,turnTime,true)
}
function plot(){
 let el=$('chart'),c=el.getContext('2d'),min=Math.min(...chart),range=Math.max(.01,Math.max(...chart)-min);
 c.clearRect(0,0,280,84);c.beginPath();
 chart.forEach((v,i)=>c.lineTo(5+i*270/Math.max(chart.length-1,1),77-70*(v-min)/range));
 c.lineWidth=6;c.lineJoin='round';c.strokeStyle='#087b7e';c.stroke();
 c.lineTo(275,84);c.lineTo(5,84);c.fillStyle='#2bcebc42';c.fill();
}
function train(now){
 if(!task||now<nextGen)return;
 let begin=performance.now();
 do{
  let r=task();if(!r)continue;
  latest=r;champ={g:r.best.g,gen:r.gen,land:st.land,score:r.best.score};
  $('num').textContent=r.gen;$('best').textContent=r.best.score.toFixed(2)+(st.land===3?'':' m');
  chart.push(r.best.score);plot();
  if(r.gen===1||r.gen===100)watch();
  if(r.gen===100){task=null;$('tip').textContent='100 代训练完成 · 已装载获胜动作，可接管或对战'}
  nextGen=now+275;return
 }while(performance.now()-begin<6)
}
function base(bp){
 return [ .42,...Array.from({length:net(bp)*2},(_,i)=>i%2?.84:(.66+i*.205)%1)]
}
const enemyGenes=new Map();
function opponent(i){
 // Short deterministic tournament for each opponent, cached after first selection.
 if(!enemyGenes.has(i)){
  let next=evolution(blueprint(i),0,50+i),result;
  do{result=next()}while(!result||result.gen<3);
  enemyGenes.set(i,result.best.g)
 }
 return spawn(blueprint(i),enemyGenes.get(i),289,-1)
}
function enter(mode){
 if(mode==='battle'||mode==='race')activeRule=rule;
 if(st.drag){st.bp=st.drag.before;st.drag=null}pointer=null;
 if(mode!=='edit'&&(!connected(st.bp)||st.bp.n.length<2)){
  toast(st.bp.n.length<2?'从核心向外拖一根骨架':'先用骨架连接所有分离的关节');return
 }
 if(mode==='train'&&!net(st.bp)){toast('至少装一条肌肉或一个车轮，才能进化');return}
 st.ready=['battle','race'].includes(mode);st.cds=[0,0];st.tape=[];st.rewound=false;st.course=null;
 resetHold();close();battleEnd='';st.paused=false;st.mode=mode;st.manual=false;st.finishTime=null;st.assisted=false;st.fx=[];st.ghost=st.foe=null;lag=0;task=null;
 modes.forEach(k=>$(k).classList.toggle('selected',k===mode||k==='edit'&&mode==='test'));
 world.style.cursor=mode==='test'?'grab':'default';
 if(mode==='edit')editUI();
 else if(mode==='train'){
  latest=null;chart=[];task=evolution(st.bp,st.land,seed++,champ);nextGen=0;
  trainUI();scene.resize();watch()
 }else{
  if(mode==='battle'||st.land===3)st.land=0;
  if(mode==='race')st.land=courses[courseIndex].land;
  st.me=spawn(st.bp,champ?.g||base(st.bp),mode==='battle'?-289:0);
  if(mode==='test')testUI();
  else if(mode==='race'){
   st.course=newCourse(courseIndex);st.me=spawn(st.bp,st.me.g,-st.me.x0);raceUI()
  }else{st.foe=opponent(enemyIndex);fightUI()}
 }
 scene.resize();scene.draw(st,turnTime,true);status();frame=performance.now()
}
modes.forEach(k=>$(k).onclick=()=>{if(k==='race'||k==='battle'){if(st.bp.n.length<2||!connected(st.bp))return toast('先连好机体再出战');setupRun(k);return}if(k!==st.mode)enter(k)});
function burst(p,n,color,msg){
 for(let i=0;i<n;i++)st.fx.push({x:p.x,y:p.y,vx:Math.random()*430-215,vy:-Math.random()*320,r:6+Math.random()*8,color,life:.4+Math.random()*.4});
 if(msg)st.fx.push({x:p.x,y:p.y-64,vx:0,vy:-110,life:.88,msg})
}
function status(){
 if(st.mode==='race'||st.mode==='battle')powersUI();
 if(st.mode==='test')$('dist').textContent=((mean(st.me.n)-st.me.x0)/100).toFixed(1)+' m';
 if(st.mode==='battle'){
  [st.me,st.foe].forEach((b,i)=>{$('life'+i).style.width=b.hp+'%';$('hp'+i).textContent=b.hp});
  $('time').textContent=Math.max(0,25-Math.floor(st.me.t/HZ));

 }
}
function advance(){
 let a=st.me,b=st.foe;
 if(st.mode==='battle'||st.mode==='race')updateGame(a,b);
 if(st.mode==='race')return;
 if(st.mode==='battle'){
  let result=arenaStep(a,b,st.b-st.a,impact,activeRule);
  if(a.t===8*HZ)toast('护栏解除！把对手撞出红线');
  if(result!==null){battleEnd=result>0?'你赢了！':result<0?'挑战失败':'平局';results()}
  return
 }
 step(a,st.land===3?0:st.land,st.mode==='test'?st:null);
 if(b){step(b);collide(a,b,(p,dmg,i)=>burst(p,16,i?'#ff8564':'#ffd640','−'+dmg))}
 if(st.ghost)step(st.ghost,st.land);
 if(st.mode==='train'&&a.t>=HZ*HORIZON)watch();
 if(st.mode==='test'&&!st.finishTime&&mean(a.n)-a.x0>=1000){
  st.finishTime=(a.t/HZ).toFixed(2);
  $('tip').textContent='10 米用时 '+st.finishTime+' 秒'+(st.assisted?' · 有手动干预':' · 自主跑完');
  burst(a.n[0],24,'#ffc237');sfx('finish')
 }
 if(st.mode==='test'&&Math.abs(mean(a.n))>6500){enter('test');toast('跑完 65 米，已回到起点')}
}
function loop(now){
 const dt=clamp((now-frame)/1000,0,.215);frame=now;
 if(!$('modal').open&&!st.paused&&!battleEnd){
  turnTime+=dt;
  if(st.mode==='train')train(now);
  if(st.mode!=='edit'&&!st.ready){
   lag+=dt*HZ*(st.mode==='battle' ? .73 : 1);
   while(lag>=1&&!battleEnd){lag--;advance()}
   if(st.me.t%4===0){
    for(let p of st.me.n)if(p.ground&&Math.abs(p.x-p.ox)>.6&&Math.random()<.26)burst({x:p.x,y:p.y+p.r},1,'#ffe9bd')
   }
   status()
  }
  st.fx=st.fx.filter(p=>(p.life-=dt)>0);
  for(let p of st.fx){p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.msg)p.vy+=dt*550}
  scene.draw(st,turnTime)
 }
 requestAnimationFrame(loop)
}
window.addEventListener('keydown',e=>{
 if($('modal').open||e.repeat||e.target.tagName==='SELECT')return;
 let key=e.key.toLowerCase();
 if(st.mode==='edit'){
  if(st.drag)return;
  if((e.ctrlKey||e.metaKey)&&key==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
  if(+key>=1&&+key<=8)selectTool(+key-1);
  return
 }
 if(key==='p'&&$('stop'))$('stop').click();
 if(st.paused||battleEnd||st.mode==='train')return;
 if(key===' '){e.preventDefault();ability('jump')}
 if(key==='j'&&['battle','race'].includes(st.mode))ability('attack');
 if(key==='r')rightBot();
 if(key==='k'||key==='l')cast(key==='k'?0:1);
 if(key==='arrowleft'||key==='arrowright'){e.preventDefault();key=key==='arrowleft'?'a':'d'}
 if(key==='a'||key==='d'){
  st.ready=false;let k=key==='a'?'a':'b';takeOver();st[k]=1;$(k).classList.add('down')
 }
});
window.addEventListener('keyup',e=>{
 let k=e.key.toLowerCase();if(k==='arrowleft')k='a';if(k==='arrowright')k='d';if(k==='a'||k==='d'){let id=k==='a'?'a':'b';st[id]=0;$(id)?.classList.remove('down')}
});
window.addEventListener('resize',()=>{scene.resize();scene.draw(st,turnTime,true)});
window.addEventListener('blur',resetHold);
$('modal').addEventListener('close',()=>{if(battleEnd&&!$('modal').open){$('tip')?.remove();footer.innerHTML=`<div class="bar">${btn('review','sword',battleEnd+' · 战绩','orange')}</div>`;$('review').onclick=st.mode==='race'?raceResults:results}});
enter('edit');requestAnimationFrame(loop);

