import {courses} from './challenge.js'
import {TAU,rad,distance,mean,clamp,floor,rnd32,HZ} from './engine.js'
const ink='#142d42',cyan='#20e8dc',gold='#ffb328',white='#fffefa',red='#ff5751';
let c,seed;
function save(){c.save()}function pop(){c.restore()}function at(x,y){c.translate(x,y)}
function start(pts){c.beginPath();for(let i=0;i<pts.length;i++)i?c.lineTo(...pts[i]):c.moveTo(...pts[i])}
function paint(color,edge,w=1){if(color){c.fillStyle=color;c.fill()}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}}
function poly(pts,col,edge,w){start(pts);c.closePath();paint(col,edge,w)}
function line(pts,col,w=1){start(pts);paint(null,col,w)}
function rect(x,y,w,h,color,r=0,edge,s){c.beginPath();c.roundRect(x,y,w,h,r);paint(color,edge,s)}
function dot(x,y,r,col,edge,w=1,ry=r){c.beginPath();c.ellipse(x,y,r,ry,0,0,TAU);paint(col,edge,w)}
function fade(y,h,...colors){let g=c.createLinearGradient(0,y,0,h);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
function txt(str,x,y,col,size,align='center'){
 c.fillStyle=col;c.font='900 '+size+'px system-ui,sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(str,x,y)
}
function cloud(x,y,k,s){
 save();at(x,y);c.scale(k,k);
 let parts=[[-105,18,29],[-59,2,41],[-14,-25,59],[37,5,44],[92,18,27],[122,24,14]];
 for(let j=0;j<2;j++){
 let col=j?'#fffdf0':s;
 for(let [a,b,r] of parts)dot(a+j*2,b-j*9,r,col,null,0,r*.82);
 rect(-159,23-j*9,312,16,col,9)
 }
 rect(-116,52,54,4,s,2);rect(51,49,129,5,s,3);pop()
}
function mountain(x,y,w,h,col,a,b){
 let top=[x,y-h];
 poly([[x-w,y],[x-w*.45,y-h*.66],[x-w*.33,y-h*.69],top,[x+w*.32,y-h*.72],[x+w*.58,y-h*.48],[x+w*.66,y-h*.44],[x+w,y]],col);
 poly([[x-w,y],[x-w*.45,y-h*.66],[x-w*.33,y-h*.69],top,[x-w*.08,y-h*.54],[x-w*.28,y-h*.3],[x-w*.23,y-h*.33],[x-w*.38,y]],a);
 if(b)poly([[x-w*.45,y-h*.66],[x-w*.33,y-h*.69],top,[x+w*.32,y-h*.72],[x+w*.43,y-h*.615],[x+w*.16,y-h*.76],[x+w*.19,y-h*.68],[x-w*.04,y-h*.84],[x-w*.18,y-h*.64],[x-w*.22,y-h*.72],[x-w*.42,y-h*.57]],b)
}
function pine(x,y,h,col){
 for(let j=0;j<3;j++){let w=h*(.14+j*.055),v=y-h+j*h*.25;poly([[x,v],[x-w,v+h*.51],[x+w,v+h*.51]],col)}
}
function background(ctx,w,h,gy){
 c=ctx;seed=rnd32(883501);let K=Math.min(w/1250,h/750);let k=Math.max(.59,K);
 rect(0,0,w,h,fade(0,gy,'#40bbe5','#91dffc','#fff9d7'));
 const sun=w*.79,Y=gy*.28;
 dot(sun,Y,94*k,'#fff8c030');dot(sun,Y,75*k,'#fffbd656');dot(sun,Y,58*k,'#fff8cf');
 for(let j=0;j<24;j++)rect(w*seed(),gy*seed()*.7,k*(35+seed()*100),k*(2+seed()*3),'#fffceb55',2);
 for(let [u,v,r] of [[.08,.31,1.3],[.27,.42,.6],[.44,.2,.4],[.68,.36,.77],[.96,.3,1.29],[.51,.56,.62]])cloud(w*u,gy*v,k*r,'#d7f4ff');
 for(let j=-1;j<=9;j++)mountain(w*(j+.12)/8,gy*.97,w*.19,gy*(.27+seed()*.31),'#88cde0','#a6deec','#ecfcff');
 mountain(w*.85,gy,w*.25,gy*.59,'#74bad4','#92d6e0','#eefaff');
 mountain(w*.17,gy,w*.27,gy*.55,'#7cbfd6','#a0dce2','#f4ffff');
 rect(0,gy*.52,w,gy*.45,fade(gy*.52,gy*.94,'#ffe7ab00','#ddf4df'));
 for(let i=0;i<3;i++){
  let p=[[0,gy+1]];
  for(let x=0;x<w+12;x+=10){
   let y=gy*(.74+i*.1)+Math.sin(x/w*13+i*4)*gy*.068+Math.sin(x/w*26+i)*gy*.023;
   if(i)pine(x,y+5,k*(6+seed()*23),['','#5bb8ac','#379495'][i]);
   p.push([x,y])
  }
  poly([...p,[w,gy+1]],['#85d0b4','#5cb9a8','#379798'][i]);
  line(p.slice(1),['#afe8b6','#73d3ad','#479f96'][i],4*k)
 }
 let top=gy*.818;
 for(let x=-30;x<w;x+=82*k){
  rect(x,top,8*k,gy-top,'#417d87');
  line([[x,top],[x+41*k,top+23*k],[x+82*k,top]],'#538d93',3*k)
 }
 rect(0,top,w,6*k,'#407c8a');rect(0,top-3*k,w,3*k,'#cae8cd');
 for(let i=-1;i<w/(35*k)+1;i++){
  let x=i*35*k,y=gy*.991+Math.sin(i*.41)*18*k;
  pine(x,y,k*(22+seed()*64),'#237983');
  pine(x+9*k,y+26*k,k*(24+seed()*69),'#1c6872');
 }
 for(let i=0;i<w;i+=12*k){
  let y=gy-Math.abs(Math.sin(i*.014))*19*k;
  dot(i,y,20*k,'#439b69');dot(i+4*k,y+7*k,20*k,'#287966')
 }
}
function wind(x,y,k,t){
 save();at(x,y);c.scale(k,k);
 poly([[-3,0],[3,0],[7,150],[-6,150]],'#f7fff8','#80bcca',2);
 rect(-4,27,9,6,'#ed9058');
 c.rotate(t*.53);
 for(let i=0;i<3;i++){c.rotate(TAU/3);poly([[0,0],[-7,-27],[-1,-87],[3,-85],[4,-30]],'#f6ffff','#91cad3',1.5);line([[-1,-78],[1,-78]],'#ff975c',5)}
 dot(0,0,7,'#fff','#5998aa',2);pop()
}
function blimp(x,y,k){
 save();at(x,y);c.scale(k,k);
 poly([[-31,-8],[-54,-23],[-47,-1],[-56,18],[-29,8]],'#ec7844','#356679',2);
 rect(-16,8,30,17,'#50798b',6,'#376279',2);
 dot(0,0,45,'#fcad45','#39677a',2,19);
 save();c.clip();rect(-28,-24,11,46,'#fff7da');rect(18,-24,7,46,'#fff7da');rect(-52,8,105,13,'#8137293a');dot(6,-9,27,'#ffffdf96',null,0,4);pop();
 for(let i=-1;i<=1;i++)dot(i*7,21,2,'#b9fcfb');pop()
}
function ground(l,r,land,battle){
 const end=1600;
 let points=[];for(let x=Math.floor(l/10)*10-10;x<r+24;x+=10)points.push([x,floor(x,land)]);
 poly([...points,[r+30,end],[l-30,end]],'#20354a');
 save();c.clip();
 for(let i=Math.floor(l/100)-1;i<r/100+2;i++){
  let x=i*100,y=floor(x,land),v=floor(x+100,land),a=Math.atan2(v-y,100);
  save();at(x,y);c.rotate(a);
  rect(0,9,98,54,'#425873',6,ink,3);rect(6,22,86,36,'#1e334a',5);
  rect(11,26,76,3,'#526679',1);rect(0,72,98,320,'#283d53',6,'#1b3044',2);
  for(let j=0;j<4;j++)line([[11+j*23,79],[4+j*23,95]],'#43576a',4);
  for(let j of [8,92])dot(j,16,3,'#8fa3ad',ink,1);
  if(i%3===0){
   rect(12,35,74,15,'#0a2539',3);
   for(let j=0;j<5;j++)rect(17+j*14,38,10,8,battle?'#ff8066':'#58ddcf',1)
  }else for(let j=0;j<5;j++)line([[24+j*14,37],[16+j*14,49]],'#52677c',6);
  pop()
 }
 line(points,ink,26);line(points,battle?'#ff7b55':'#ffbd42',16);line(points.map(([x,y])=>[x,y+1]),'#fff6b3',3);
 pop()
}
function screw(x,y,r=6){
 dot(x,y,r,'#6b8594',ink,1.8);line([[x-r*.38,y+r*.3],[x+r*.38,y-r*.3]],ink,1.6)
}
function strut(a,b,m,hue,selected,active){
 let w=distance(a,b);if(w<1)return;
 save();at(a.x,a.y);c.rotate(Math.atan2(b.y-a.y,b.x-a.x));
 if(selected)rect(-5,-17,w+10,34,'#fff7b0',14);
 if(!m){
  rect(0,-12,w,24,ink,6);
  rect(2,-8,w-4>0?w-4:0,16,'#829cae',5);
  rect(3,-8,Math.max(0,w-6),10,'#e1eced',4);
  if(w>58){
   rect(20,-9,w-40,18,hue,4,ink,2.5);
   line([[24,-5],[w-24,-5]],'#ffffff91',2.6);
   for(let x=30;x<Math.min(55,w-24);x+=9)line([[x,4],[x+4,-3]],ink,3);
   screw(w-28,0,3)
  }
 }else{
  line([[0,0],[w,0]],ink,16);line([[0,0],[w,0]],'#a0b9c9',9);line([[0,-2],[w,-2]],white,2);
  const u=Math.min(20,w*.19);
  rect(u,-10,w-2*u,20,'#742d3a',5,ink,3);
  let count=Math.max(2,Math.round(w/16));
  for(let j=0;j<count;j++){
   let x=u+1+(w-2*u-1)*j/count;
   line([[x,-8],[x+4,8]],ink,10);line([[x,-8],[x+4,8]],active?'#ff9353':red,6.5);
   line([[x,-7],[x+1,-4]],'#ffceaa',3)
  }
  for(let x of [u,w-u])rect(x-4,-12,9,24,'#8294ae',2,ink,2.5)
 }
 pop()
}
function joint(p,dir,hue,t,hot,blink,focus){
 save();at(p.x,p.y);c.scale(dir,1);
 const k=p.k;
 if(focus){dot(0,0,rad(k)+7,'#fffbba94','#fff8c2',3)}
 if(k===0){
  let a=Math.sin(t*3)*4;
  line([[-19,-20],[-31+a,-50]],ink,4);
  dot(-31+a,-50,6,'#fd6454',ink,3);
  rect(-40,-31,79,66,'#7a98a9',23,ink,5);
  rect(-39,-34,78,60,'#f8fbf4',23,ink,4);
  rect(-33,-26,64,11,hue,6);
  rect(-29,-17,71,39,hot?'#a94135':'#113048',16,ink,3);
  rect(-23,-14,59,7,'#3f5b68',5);
  for(let x of [-5,23]){dot(x,2,8,'#81fff252',null,0,blink?2:13);rect(x-5,blink?2:-7,10,blink?3:19,hot?'#ffbfb0':cyan,5)}
  rect(-48,-14,14,35,hue,6,ink,3);screw(-41,3,4);
  line([[-7,29],[7,29]],ink,3)
 }else if(k===4){
  if(p.fire){
   const fl=58+Math.sin(t*32)*11;
   poly([[-13,12],[-fl,5],[-fl+12,2],[-fl-23,-2],[-20,-10]],'#ff682c','#fff6c2',2);
   poly([[-15,8],[-fl+1,1],[-20,-6]],'#fff886')
  }
  poly([[-10,-7],[-23,-24],[6,-19],[18,0],[6,19],[-23,24],[-10,7]],'#f96948',ink,3);
  rect(-29,-13,17,26,'#42627b',5,ink,3);rect(-30,-8,6,16,cyan);
  poly([[-16,-15],[9,-15],[26,0],[9,15],[-16,15]],white,ink,4);
  dot(2,0,9,'#10d2dc',ink,3);dot(0,-3,3,white)
 }else if(k===5){
  dot(0,0,25,'#647890',ink,4);
  for(let w of [19,13]){
   c.beginPath();c.arc(0,0,15,0,Math.PI);paint(null,w===19?ink:'#ff5348',w)
  }
  for(let a of [-15,15]){
   rect(a-7,-15,14,19,'#ff5348',2,ink,2);
   rect(a-7,-19,14,11,cyan,2,ink,2)
  }
  dot(0,-7,5,gold,ink,2)
 }else if(k===3){
  c.rotate(t*1.5);
  for(let j=0;j<8;j++){c.rotate(TAU/8);poly([[-9,-20],[0,-39],[10,-20]],'#c6d9e0',ink,3)}
  dot(0,0,27,'#42536d',ink,4);dot(0,0,20,'#758ba1',ink,3);
  dot(0,0,14,hue,ink,3);screw(0,0,7)
 }else if(k===2){
  c.rotate(p.spin||0);
  dot(0,0,33,'#273951',ink,5);for(let j=0;j<12;j++){c.rotate(TAU/12);rect(-5,-33,10,5,'#54697c',1)}
  dot(0,0,22,hue,ink,4);dot(0,0,13,'#d9eeef',ink,3);screw(0,0)
 }else{
  dot(0,1,16,'#718b9b',ink,4);dot(0,-2,13,'#f6fffb',ink,2.5);dot(0,-2,8,hue,ink,2.4);dot(-2,-5,2.4,white)
 }
 pop()
}
export function robot(ctx,b,t,hue=gold,hover=-1,hoverE=-1){
 c=ctx;
 for(let m of [0,1])b.e.forEach((l,i)=>{if(l.m===m)strut(b.n[l.a],b.n[l.b],m,hue,i===hoverE,l.target<l.len*.9)});
 for(let i=b.n.length-1;i>=0;i--)joint(b.n[i],b.dir||1,hue,t,b.hit>21,(t+1.5)%4.6<.14,i===hover)
}
export function thumbnail(el,bp,hue=gold){
 c=el.getContext('2d');c.lineCap=c.lineJoin='round';
 const xs=bp.n.map(p=>p.x),ys=bp.n.map(p=>p.y),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);
 const s=Math.min(el.width/(w+115),el.height/(h+125));
 save();at(el.width/2,el.height/2);c.scale(s,s);at(-Math.min(...xs)-w/2,-Math.min(...ys)-h/2);robot(c,bp,1,hue);pop()
}
function stage(r,t){
 const x=courses[r.i].meters*100,y=floor(x,courses[r.i].land);
 for(let p of r.pads)if(!p.used){
  save();at(p.x,p.y);c.rotate(Math.atan((floor(p.x+30,courses[r.i].land)-floor(p.x-30,courses[r.i].land))/60));
  rect(-62,-14,124,23,'#0b5581',5,ink,4);
  for(let i=0;i<5;i++){
   let a=-49+i*22;
   line([[a,-10],[a+9,-4],[a,3]],i===Math.floor(t*9)%5?'#fff':cyan,6)
  }pop()
 }
 for(let p of r.gems)if(!p.used){
  save();at(p.x,p.y);
  dot(0,0,36+Math.sin(t*5+p.x)*4,'#50fff16e');
  poly([[-26,-10],[-15,-25],[15,-25],[26,-10],[0,25]],'#04cac5',ink,4);
  poly([[-26,-10],[0,25],[-8,-10]],'#297caf');poly([[26,-10],[0,25],[8,-10]],'#066f9c');
  poly([[-9,-10],[0,-23],[9,-10],[0,19]],'#90fff0');
  line([[-19,-11],[-11,-19],[6,-19]],white,4);
  pop()
 }
 for(let p of r.mines)if(!p.used){
  save();at(p.x,p.y);
  dot(0,0,41+Math.sin(t*8)*5,'#ff53353f');
  for(let i=0;i<8;i++){c.rotate(TAU/8);poly([[-8,-19],[0,-35],[8,-19]],red,ink,3)}
  dot(0,0,25,'#c3343c',ink,4);dot(0,-2,19,red,ink,2);
  line([[0,-13],[0,1]],white,6);dot(0,10,3,white);pop()
 }
 save();at(x,y);
 rect(-8,-343,16,350,white,5,ink,4);
 for(let i=0;i<10;i++)rect(-6,-20-31*i,12,14,ink);
 rect(-10,-351,134,76,white,3,ink,4);
 for(let i=0;i<7;i++)for(let j=0;j<4;j++)if((i+j)%2===0)rect(-8+i*18.5,-349+j*18,18.5,18,ink);
 rect(-7,-274,132,41,gold,6,ink,4);txt('终点',58,-253,ink,24);pop()
}
function powers(b){
 const x=mean(b.n),y=b.n.reduce((a,p)=>a+p.y,0)/b.n.length;
 if(b.shield){
  let r=Math.max(...b.n.map(p=>distance(p,{x,y})+p.r))+14;
  dot(x,y,r,'#89fff52e','#ccfff9',7);dot(x,y,r+5,null,'#109eb7',3)
 }
 if(b.field||b.pulse){
  let wave=b.pulse?1-b.pulse/33:(b.field%40)/40;
  save();c.globalAlpha=1-wave*.82;
  for(let d of [0,26])dot(x,y,d+50+wave*350,null,b.pulse?'#fff6a3':'#c59aff',9);
  pop()
 }
}

export function view(canvas){
 let bg=document.createElement('canvas'),w,h,d,S,cx,gy,cam=0,editS,editX,editY,lift=0;
 const ctx=canvas.getContext('2d',{alpha:false});
 function resize(){
  w=canvas.clientWidth;h=canvas.clientHeight;d=Math.min(window.devicePixelRatio||1,1.65);
  canvas.width=bg.width=Math.round(w*d);canvas.height=bg.height=Math.round(h*d);
  let hud=document.querySelector('header').offsetHeight;
  let bottom=document.querySelector('footer').offsetHeight;
  gy=h-bottom-Math.max(25,h*.06)-(w<h*.65?h*.082:0);
  let room=gy-hud;
  editS=Math.max(.15,Math.min((w-32)/760,(room-16)/412,1.68));
  editX=w/2;editY=gy;
  let b=bg.getContext('2d');b.setTransform(d,0,0,d,0,0);background(b,w,h,gy);
  ctx.lineCap=ctx.lineJoin='round'
 }
 function coord(x,y){return {x:(x-cx)/S+cam,y:(y-gy)/S-lift}}
 function draw(st,t,force=false){
  if(!w)resize();
  let race=st.mode==='race',hue=['#ffb328','#00d9d3','#b991ff','#a6e858','#f7fbff'][st.bp.paint||0]||gold;
  let battle=st.mode==='battle',edit=st.mode==='edit',land=st.land===3?0:st.land;
  let leader=edit?0:mean(st.me.n),b=st.foe;
  if(edit){
   const span=Math.max(280,...st.bp.n.map(p=>Math.abs(p.x)+53)),height=Math.max(315,...st.bp.n.map(p=>-p.y+68));
   if(!st.drag)editS=Math.max(.14,Math.min((w-23)/(span*2),(gy-document.getElementById('sub').getBoundingClientRect().bottom-8)/height,1.75))
  }
  const lastS=S;
  S=edit?editS:Math.max(.12,Math.min((gy-document.querySelector('header').offsetHeight)/(battle?485:462),w/(w<680?650:925),1.3));
  cx=edit?editX:w*.5;
  let target=edit||battle?0:b?(mean(b.n)+leader)/2:leader;
  if(race)S=Math.min(S,w/(w<600?912:1250),1.12);
  if(b){
   let all=st.me.n.concat(b.n),lo=Math.min(...all.map(p=>p.x)),hi=Math.max(...all.map(p=>p.x));
   target=(lo+hi)/2;
   S=Math.min(S,w/(hi-lo+190));
   if(lastS&&!force)S=lastS*.84+S*.16
  }
  if(race)target+=w/S*.17;
  if(edit||force||race)cam=target;else cam+=(target-cam)*(b?.38:.17);
  c=ctx;c.resetTransform();c.drawImage(bg,0,0);c.setTransform(d,0,0,d,0,0);
  let k=Math.max(.48,Math.min(w/1250,h/750)),z=cam*.019;
  for(let [u,v] of [[.09,1.12],[.194,.74],[.878,.91],[.949,.6]])wind(((w*u-z+100)%(w+200)+(w+200))%(w+200)-100,gy*.82-v*122*k,k*v,t+u*6);
  blimp(w*.24+Math.sin(t*.18)*w*.025,gy*.32+Math.sin(t*.76)*6,k*.83);
  if(race&&st.course.i>0){
   rect(0,0,w,gy,st.course.i===1?fade(0,gy,'#eb617693','#ffc0783f'):fade(0,gy,'#4650a8b5','#64cdf052'));
   if(st.course.i===2)for(let i=0;i<30;i++){
    let x=w-((i*177+t*315)%(w+100)),y=i*83%gy;
    line([[x,y],[x+26+i%53,y-6]],'#efffff7e',2)
   }
  }
  lift=edit||battle?0:-floor(race?leader:cam,land);
  save();at(cx-cam*S,gy+lift*S);c.scale(S,S);
  let left=cam-cx/S,right=cam+(w-cx)/S;
  if(edit){
   for(let x=-480;x<=480;x+=32)for(let y=-32;y>=-448;y-=32)dot(x,y,1.55/S,'#ffffff80');
   if(st.tool!==0||st.drag){
    save();c.setLineDash([8,8]);rect(-480,-450,960,450,null,6,'#ffffffb0',1.5/S);pop()
   }
  }else{
   if(!battle&&!race)for(let x=Math.floor(left/500)*500;x<right;x+=500){
    let y=floor(x,land);
    rect(x-4,y-96,8,96,ink);
    rect(x-41,y-120,82,38,ink,6,'#fef6c8',3);
    txt(battle?'⚡':(x/100)+'m',x,y-100,white,22);
   }
   if(battle)for(let x of [-555,555]){
    let rail=st.me.t<8*HZ?'#33ffe4':'#ff3525';
    line([[x,-20],[x,-305]],rail,9);
    rect(x-7,-26,14,26,red);line([[x,-29],[x,-330]],'#ff725467',5);
    for(let j=0;j<4;j++)line([[x-13,-50-j*48],[x,-67-j*48],[x+13,-50-j*48]],'#ffecd3',6)
   }
  }
  ground(left,right,edit?0:land,battle);
  if(race)stage(st.course,t);
  function drawBot(body,color,alpha=1){
   save();c.globalAlpha=alpha;
   for(let p of body.n)dot(p.x,floor(p.x,edit?0:land)+1,33,'#15293640',null,0,5);
   if(body.hit>29){let p=body.n[0];dot(p.x,p.y,56+(36-body.hit)*5,null,'#fff9ca',5)}
   if(body.heavy)for(let p of body.n)dot(p.x,p.y,p.r+9,'#ff784a6b','#fff4ae',3);
   robot(c,body,t,color,edit?st.hover:-1,edit?st.hoverE:-1);pop()
  }
  if(edit){
   drawBot(st.bp,hue);
   if(st.drag?.start){
    let {start:a,p}=st.drag;save();c.globalAlpha=.85;
    strut(a,p,st.tool===2,hue,false,false);joint({...p,k:st.tool>=3?st.tool-1:1},1,hue,t,false,false,true);pop()
   }
  }else{
   if(st.ghost){drawBot(st.ghost,'#94d1ec',.34)}
   if(b)drawBot(b,'#f96267');
   drawBot(st.me,hue);powers(st.me);
   if(battle){
    for(let [body,col,text] of [[st.me,gold,'你'],[b,'#ff7769','对手']]){
     let p=body.n[0],q=clamp(1/S,.92,2.4);
     save();at(p.x,p.y-58-15*q);c.scale(q,q);
     rect(-24,-13,48,26,col,9,ink,2);txt(text,0,0,ink,14);
     poly([[-6,12],[6,12],[0,19]],ink);pop()
    }
   }
   if(st.ready){
    let x=cam,y=-(gy-document.querySelector('#sub').getBoundingClientRect().bottom)*.72/S-lift;
    save();at(x,y);c.scale(1/S,1/S);
    rect(-104,-22,208,44,ink,14,'#fff7c9',2);
    txt('点击场地 · 冲撞起步',0,0,white,17);pop()
   }
   if(st.grab){let p=st.me.n[st.grab.i];line([[p.x,p.y],[st.grab.x,st.grab.y]],white,5);dot(st.grab.x,st.grab.y,9,gold,ink,3)}
  }
  for(let p of st.fx){
   save();c.globalAlpha=clamp(p.life*3,0,1);
   if(p.msg){txt(p.msg,p.x,p.y,ink,42);txt(p.msg,p.x,p.y-4,white,42)}
   else dot(p.x,p.y,p.r*p.life,p.color);
   pop()
  }
  pop()
 }
 return {draw,coord,resize,scale:()=>S}
}
