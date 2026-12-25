/*SIM*/
const T=48,ROWS=16,WH=ROWS*T,Y=h=>(ROWS-h)*T;
const SOL=[],G=(a,b,h,k)=>SOL.push({x:a*T,y:Y(h),w:(b-a)*T,h:h*T+300,k}),B=(a,b,h0,h1,k)=>SOL.push({x:a*T,y:Y(h1),w:(b-a)*T,h:(h1-h0)*T,k});
// Zona 1: las viñas
G(-8,-1,12,'vine');G(-1,14,3,'vine');G(14,18,4,'vine');G(20,36,3,'vine');G(36,39,5,'vine');G(42,46,4,'vine');G(46,50,3,'vine');G(50,52,5,'vine');G(52,69,3,'vine');
// Zona 2: los tejados
G(69,76,8,'roof');G(84,92,7,'roof');G(99,107,8,'roof');G(111,121,9,'roof');
// Zona 3: la bodega
G(121,142,3,'cave');G(142,144,5,'cave');G(144,156,1,'cave');G(156,164,3,'cave');G(164,166,5,'cave');G(166,184,3,'cave');G(184,186,10.5,'cave');
B(125,172,9,16,'ceil');B(172,184,13,16,'ceil');
// el laberinto
for(const[a,b,h]of[[172,174.6,5.5],[176.2,181.4,5.5],[183,184,5.5],[172,178,8],[179.6,184,8],[174.6,184,10.5]])B(a,b,h-.5,h,'slab');
B(177,177.5,5.5,7.5,'slab');B(180.6,181.1,8,8.9,'slab');
// Zona 4: la estampida
G(186,200,7,'road');G(202,206,6,'road');G(206,207,7,'road');G(207,218,6,'road');G(221,225,5,'road');G(225,226,6.4,'road');G(226,232,5,'road');G(238,249,5,'road');G(249,284,9,'road');G(284,292,16,'road');
const PLAT=[[26,29,5.4],[47.2,49,5],[150.4,152.2,4.6],[133,135.5,5.3]].map(([a,b,h])=>({x:a*T,y:Y(h),w:(b-a)*T}));
const MOV=[[93,96.5,7.6,7.6,2.4,1.1],[107.7,107.7,6,9.4,2.6,1.2],[145,148,3.6,3.6,2,1.2],[152.8,153.6,3.4,5,1.9,1.4]].map(([a,b,h0,h1,w,s])=>({a:a*T,b:b*T,y0:Y(h0),y1:Y(h1),w:w*T,s}));
const CRU=[[77.2,8],[79.6,8.4],[82,7.8],[232.2,5],[233.7,5],[235.2,5],[236.7,5]].map(([x,h])=>({x:x*T,y:Y(h),w:1.4*T}));
const SPK=[[47,49.5,3],[161,162.5,3],[212.6,214,6],[241,242.3,5]].map(([a,b,h])=>({x:a*T,y:Y(h)-20,w:(b-a)*T,h:20}));
const SAW=[[15.4,17,4,2],[71.5,74.6,8,1.6],[166.9,169.8,3,2.2],[179.2,181,5.5,1.8],[228.5,228.5,5,1]].map(([a,b,h,s])=>({a:a*T,b:b*T,y:Y(h)-9,s,r:27}));
const sawAt=(q,t)=>q.a+(q.b-q.a)*(1-Math.cos(t*q.s))/2;
const PLN=[[43.2,4],[105.4,8],[142.9,5],[273.5,9]].map(([x,h])=>({x:x*T,y:Y(h)}));
const BOX=[[44.8,4],[62.2,3]].map(([x,h])=>({x:x*T,y:Y(h+3.3),w:T,h:3.3*T}));
const LIQ=[{x:144*T,y:Y(2.3),w:12*T}];
const SPR=[[66,3],[246.4,5]].map(([x,h])=>({x:x*T,y:Y(h)-26,w:1.7*T,h:26}));
const PEN={x:103*T,y:Y(13),L:4.15*T,r:25};
const BAR={x:140.7*T,y:Y(8.3),min:125.5*T,every:2.5};
const PLT={x:157.8*T,y:Y(3)-7,w:1.3*T,h:7,secs:5};
const CPS=[[2,3],[50.6,5],[63.4,3],[99.7,8],[122.6,3],[156.7,3],[173,3],[189.6,7],[249.5,9]].map(([x,h])=>({x:x*T,y:Y(h)}));
const GOAL=280*T,HERD={trig:194*T,from:182*T,stop:248.2*T};
const ZON=[[0,'Las viñas'],[64,'Los tejados'],[121,'La bodega'],[186,'La estampida'],[250,'El Aberroncho']].map(([x,n])=>({x:x*T,n}));
const HINT=[[4,'m'],[13,'w'],[21,'e'],[40.5,'z'],[46.4,'s'],[53,'g'],[65,'t'],[74,'c'],[100,'b'],[126,'r'],[144,'v'],[157,'p'],[172.5,'l'],[189.5,'h'],[250,'j']].map(([x,k])=>({x:x*T,k}));
const FOES=[[29,3,21,35.5],[56.5,3,52.2,59.5],[88,7,84.5,91.5],[116,9,112.5,120],[179,3,177,183.5],[180,10.5,177,183.5]];
const UVA=[];
for(const[x,h,n=3,dx=1,arc=0]of[[6,4.2,4],[15,5.2,3],[18.2,5.6,3,.8,.7],[26.6,6.4,3,.9],[39.3,6.6,3,1,.6],[47.4,6,2],[55,5.6,3],[62,4.2,3],[66.9,8,1],[66.9,9.6,1],[71,9.2,4],[79.9,10,1],[86,8.2,4],[93.8,9,4],[101,9.2,2],[105,9.2,2],[108.7,11,1],[113,10.2,4],[122.8,7,1],[122.8,5.6,1],[128,5.6,3,1.4,.5],[133.4,6.4,2,1],[146,5.4,3],[150.8,5.8,2,.8],[159,4.2,2],[164.4,6.2,2],[172.8,6.2,4,.9],[182,8.8,3,.7],[174,9,3,.9],[178,11.4,4,1],[193,8.4,4],[200,9,3,.9,.6],[208.5,7.2,3],[212.4,8.3,3,.9,.4],[218.4,8,3,1,.6],[233,6.4,4,1.2],[241,7.4,2,.9],[247,8.4,1],[247.4,10.2,1],[275,10.2,4]])
 for(let i=0;i<n;i++)UVA.push({x:(x+i*dx)*T,y:Y(h+arc*Math.sin(n>1?i/(n-1)*Math.PI:0))});
const STAR=[[27.5,7.7],[66.9,10.9],[134.2,7.7],[172.8,6.9],[247.3,11.6]].map(([x,h])=>({x:x*T,y:Y(h)}));
const AR={l:251.4*T,r:270*T,y:Y(9)};
const mkBoss=()=>({on:0,x:266*T,y:Y(9)-88,w:44,h:88,d:-1,s:'wait',t:0,hp:3,v:0,vy:0,n:0,wv:[],sal:null});
const mkFoes=()=>FOES.map(([x,h,a,b])=>({x:x*T,y:Y(h)-74,w:38,h:74,a:a*T,b:b*T,d:-1,s:'walk',t:0,v:0,vy:0,k:0}));
const mkPln=()=>PLN.map(()=>({hp:3,t:1.2,o:0}));
const PH=58,LIVES=5;
const newGame=()=>({t:0,time:0,p:{x:2.5*T,y:Y(3)-PH,w:26,h:PH,vx:0,vy:0,d:1,g:1,on:-1,co:0,bu:0,cut:0,inv:0,kb:0},
 hp:LIVES,cp:0,dead:0,deaths:0,uv:{},foe:mkFoes(),cr:CRU.map(()=>0),bar:[],bt:1,gate:{br:0},door:0,pl:0,herd:{on:0,x:HERD.from,crash:0},win:0,pn:0,box:BOX.map(()=>2),pln:mkPln(),bug:[],boss:mkBoss(),st:{}});
let EV=[];const ev=(n,x,y,a)=>EV.push({n,x,y,a});
const hit=(a,b)=>a.x+.01<b.x+b.w&&a.x+a.w-.01>b.x&&a.y+.01<b.y+b.h&&a.y+a.h-.01>b.y;
const setH=(e,h)=>{e.y+=e.h-h;e.h=h};
const movAt=(m,t)=>{const k=(1-Math.cos(t*m.s))/2;return{x:m.a+(m.b-m.a)*k,y:m.y0+(m.y1-m.y0)*k,w:m.w}};
const FENCE={x:60*T,y:Y(7.2),w:.7*T,h:4.2*T,fence:1},DOORH=6*T;
const doorRect=S=>({x:171*T,y:Y(9),w:.6*T,h:DOORH*(1-S.door)});
const penAng=t=>1.02*Math.sin(t*1.9);
const penPos=t=>{const a=penAng(t);return{x:PEN.x+Math.sin(a)*PEN.L,y:PEN.y+Math.cos(a)*PEN.L}};
let LIVE=[];
function mx(e,dx){e.x+=dx;let r=null;for(const L of[SOL,LIVE])for(const s of L)if(hit(e,s)){e.x=dx>0?s.x-e.w:s.x+s.w;r=s}return r}
function my(e,dy,ow){const pb=e.y+e.h;e.y+=dy;let r=null;
 for(const L of[SOL,LIVE])for(const s of L)if(hit(e,s)){if(dy>0){e.y=s.y-e.h;r=s}else{e.y=s.y+s.h;r=s}}
 if(ow&&dy>=0)for(const s of ow)if(e.x+e.w>s.x+2&&e.x<s.x+s.w-2&&pb<=s.y+3&&e.y+e.h>=s.y){e.y=s.y-e.h;r=s}
 return r}
function die(S,why){if(S.dead>0||S.win)return;S.dead=1;S.deaths++;S.hp--;S.p.vy=-520;ev('die',S.p.x,S.p.y,why)}
function hurt(S,d){const p=S.p;if(p.inv>0||S.dead>0||S.win)return;if(S.hp<=1)return die(S,'foe');S.hp--;p.inv=1.5;p.kb=.26;p.vx=d*360;p.vy=-400;p.on=-1;ev('hurt',p.x+13,p.y+20)}
function respawn(S){const c=CPS[S.cp];Object.assign(S.p,{x:c.x+8,y:c.y-PH,vx:0,vy:0,d:1,on:-1,inv:1,kb:0,bu:0,co:0});
 if(S.hp<=0)S.hp=LIVES;S.dead=0;S.foe=mkFoes();S.cr=CRU.map(()=>0);S.bar=[];S.bt=1.2;S.pl=0;S.door=0;S.herd={on:0,x:HERD.from,crash:0};S.pln=mkPln();S.bug=[];S.pn=0;if(S.boss.hp>0)S.boss=mkBoss();if(CPS[S.cp].x<FENCE.x)S.gate.br=0;ev('back',c.x,c.y)}
function foeStep(S,e,dt){const p=S.p;e.t+=dt;if(e.s==='gone')return;
 const pc=p.x+13,ec=e.x+19,dx=pc-ec,pf=p.y+p.h,ef=e.y+e.h;
 e.vy=Math.min(900,e.vy+2200*dt);const gr=my(e,e.vy*dt);if(gr)e.vy=0;
 if(e.y>WH+100){e.s='gone';return}
 if(Math.abs(dx)>1300&&e.s==='walk')return;
 if(e.s==='walk'){e.x+=0;const w=mx(e,e.d*58*dt);if(w||e.x<e.a&&e.d<0||e.x+e.w>e.b&&e.d>0)e.d*=-1;
  if(!S.dead&&Math.abs(dx)<330&&Math.abs(pf-ef)<100&&pf>e.y-50&&(dx*e.d>0||Math.abs(dx)<170)){e.s='look';e.t=0;e.d=dx<0?-1:1;ev('snort',ec,e.y)}}
 else if(e.s==='look'){if(e.t<.38&&dx)e.d=dx<0?-1:1;if(e.t>.62){e.s='charge';e.t=0;e.v=160;setH(e,58);ev('charge',ec,e.y)}}
 else if(e.s==='charge'){e.v=Math.min(430,e.v+900*dt);const w=mx(e,e.d*e.v*dt);
  if(w){if(w.fence){S.gate.br=1;ev('break',FENCE.x+16,FENCE.y+100);e.v=160}else ev('bonk',e.x+(e.d>0?38:0),e.y+20);e.s='stun';e.t=0;e.v=0;setH(e,74)}
  else if(-dx*e.d>230||e.t>2.6){e.s='walk';e.t=0;setH(e,74);e.a=Math.min(e.a,e.x);e.b=Math.max(e.b,e.x+38)}}
 else if(e.s==='stun'){if(e.v){mx(e,e.v*dt);e.v*=1-6*dt;if(Math.abs(e.v)<20)e.v=0}if(e.t>1.5){e.s='walk';e.t=0;e.d=dx<0?-1:1}}
 else if(e.s==='ball'){if(e.t>3.6){setH(e,74);e.s='look';e.t=0;ev('pop',ec,e.y)}}
}
const OPEN={stun:1,rec:1,thrown:1};
function bossHit(S){const b=S.boss;if(!OPEN[b.s])return 0;b.hp--;b.sal=null;b.wv=[];b.v=S.p.d*300;b.vy=-260;b.t=0;b.s=b.hp?'hit':'down';ev(b.hp?'bosshit':'bossdown',b.x+22,b.y+30);return 1}
function bossStep(S,dt){const b=S.boss,p=S.p;
 if(!b.on){if(p.x>255*T&&S.dead<=0&&p.g){b.on=1;b.s='intro';b.t=0;ev('boss',b.x,b.y)}return}
 b.t+=dt;b.vy=Math.min(900,b.vy+2200*dt);if(my(b,b.vy*dt))b.vy=0;
 const dx=p.x+13-b.x-22,D=Math.abs(dx),go=s=>{b.s=s;b.t=0},face=()=>{b.d=dx<0?-1:1};
 const box=(w,h)=>({x:b.d>0?b.x+30:b.x+14-w,y:b.y+88-h,w,h});
 if(b.s==='intro'){face();if(b.t>1.3)go('walk')}
 else if(b.s==='walk'){face();mx(b,b.d*(100+(3-b.hp)*25)*dt);
  if(D<92&&b.t>.35)go('wind');else if(b.t>1.3){b.n++;const o=b.hp===3?['look']:b.hp===2?['slam','look']:['toss','look','slam'];go(o[b.n%o.length]);ev('snort',b.x+22,b.y)}}
 else if(b.s==='wind'){if(b.t<.25)face();if(b.t>.5){go('swing');ev('swing',b.x+22,b.y+40)}}
 else if(b.s==='swing'){if(b.t<.16&&hit(box(86,74),p))hurt(S,b.d);if(b.t>.24)go('rec')}
 else if(b.s==='look'){face();if(b.t>.65){go('charge');b.v=200;ev('charge',b.x+22,b.y)}}
 else if(b.s==='charge'){b.v=Math.min(470,b.v+950*dt);if(hit({x:b.x+4,y:b.y+26,w:36,h:62},p))hurt(S,b.d);if(mx(b,b.d*b.v*dt)){b.v=0;go('stun');ev('bonk',b.x+(b.d>0?44:0),b.y+30)}}
 else if(b.s==='slam'){face();if(b.t>.7){go('rec');ev('slam',b.x+22+b.d*50,b.y+88);b.wv.push({x:b.x+22+60,d:1},{x:b.x+22-60,d:-1})}}
 else if(b.s==='toss'){face();if(b.t>.6){go('thrown');b.sal={x0:b.x+22+b.d*30,d:b.d,u:0,x:b.x,y:b.y+62};ev('swing',b.x+22,b.y+40)}}
 else if(b.s==='thrown'){const q=b.sal;q.u+=dt/1.8;q.x=q.x0+q.d*430*Math.sin(q.u*Math.PI);if(hit({x:q.x-26,y:q.y-12,w:52,h:24},p))hurt(S,p.x+13<q.x?-1:1);if(q.u>=1){b.sal=null;go('rec')}}
 else if(b.s==='rec'||b.s==='stun'){if(b.t>(b.s==='stun'?1.7:.95))go('walk')}
 else if(b.s==='hit'||b.s==='down'){mx(b,b.v*dt);b.v*=1-4*dt;if(b.s==='hit'&&b.t>.8)go('walk')}
 b.wv=b.wv.filter(w=>{w.x+=w.d*300*dt;if(hit({x:w.x-13,y:AR.y-26,w:26,h:26},p))hurt(S,w.d);return w.x>AR.l+30&&w.x<AR.r-12});
 if(b.hp>0&&p.vy>60&&hit(p,b)&&p.y+PH<b.y+34){p.vy=-660;p.cut=0;if(!bossHit(S))ev('clank',b.x+22,b.y)}
}
function step(S,I,dt){const p=S.p;S.t+=dt;
 if(S.win){S.win+=dt;p.vx=0;p.vy+=2200*dt;LIVE=[];if(my(p,p.vy*dt)){p.vy=0;p.g=1}return}
 S.time+=dt;
 LIVE=[];if(!S.gate.br)LIVE.push(FENCE);if(S.door<.99)LIVE.push(doorRect(S));BOX.forEach((b,i)=>{if(S.box[i]>0)LIVE.push(b)});if(S.boss.hp>0){LIVE.push({x:AR.r,y:AR.y-4*T,w:20,h:4*T});if(S.boss.on)LIVE.push({x:AR.l,y:AR.y-4*T,w:20,h:4*T})}
 for(const e of S.foe)foeStep(S,e,dt);
 // barriles
 if(p.x>122*T&&p.x<145*T){S.bt-=dt;if(S.bt<=0){S.bt=BAR.every;S.bar.push({x:BAR.x-20,y:BAR.y,w:40,h:40,vy:0,r:0});ev('barrel',BAR.x,BAR.y)}}
 S.bar=S.bar.filter(b=>{b.vy=Math.min(900,b.vy+2000*dt);if(my(b,b.vy*dt)){if(b.vy>300)ev('thud',b.x+20,b.y+40);b.vy=0}const w=mx(b,-185*dt);b.r-=185*dt/20;if(w||b.x<BAR.min){ev('crack',b.x+20,b.y+20);return false}return true});
 // tejas y barriles que se hunden
 S.cr=S.cr.map((c,i)=>c>0?(c+dt>3?0:c+dt):0);
 // puerta con tiempo
 if(S.pl>0)S.pl=Math.max(0,S.pl-dt);
 if(S.pl>0)S.door=Math.min(1,S.door+4*dt);else if(S.door>0&&!hit({x:171*T-4,y:Y(9),w:.6*T+8,h:DOORH},p))S.door=Math.max(0,S.door-1.3*dt);
 // estampida
 const H=S.herd;if(!H.on&&p.x>HERD.trig){H.on=1;ev('herd',p.x,p.y)}
 if(H.on&&!H.crash&&!S.dead){H.x+=(p.x-H.x>430?318:246)*dt;if(H.x>HERD.stop){H.crash=.01;ev('bonk',HERD.stop+30,Y(6));ev('crash',HERD.stop,Y(6))}}else if(H.crash)H.crash+=dt;
 if(S.dead>0){S.dead-=dt;p.vy+=1700*dt;p.y+=p.vy*dt;if(S.dead<=0)respawn(S);return}
 // protagonista
 p.inv=Math.max(0,p.inv-dt);p.kb=Math.max(0,p.kb-dt);
 const ow=PLAT.slice(),mv=MOV.map(m=>movAt(m,S.t)),mo=MOV.map(m=>movAt(m,S.t-dt));
 if(p.on>=0){const a=mv[p.on],b=mo[p.on];mx(p,a.x-b.x);p.y=a.y-p.h}
 mv.forEach((m,i)=>{m.mi=i;ow.push(m)});CRU.forEach((c,i)=>{if(S.cr[i]<.6)ow.push({x:c.x,y:c.y,w:c.w,ci:i})});
 const dir=p.kb>0?0:(I.r?1:0)-(I.l?1:0);
 if(dir){p.d=dir;const a=(p.g?2700:2000)*dt;p.vx+=dir*a*(p.vx*dir<0?1.6:1);const mv=285*(I.ax||1),av=Math.abs(p.vx);if(av>mv)p.vx=Math.sign(p.vx)*Math.max(mv,av-9000*dt)}
 else if(p.kb<=0){const f=(p.g?2600:1300)*dt;p.vx=Math.abs(p.vx)<f?0:p.vx-Math.sign(p.vx)*f}
 p.co=p.g?.1:Math.max(0,p.co-dt);p.bu=I.jp?.13:Math.max(0,p.bu-dt);
 if(p.bu>0&&p.co>0&&p.kb<=0){p.vy=-790;p.bu=0;p.co=0;p.g=0;p.on=-1;p.cut=1;ev('jump',p.x+13,p.y+PH)}
 if(p.cut&&!I.j&&p.vy<-300)p.vy=-300;if(p.vy>=0)p.cut=0;
 p.vy=Math.min(900,p.vy+2200*dt);
 if(mx(p,p.vx*dt))p.vx=0;
 const was=p.vy,l=my(p,p.vy*dt,ow);p.on=-1;
 if(l){if(was>0){if(!p.g&&was>250)ev('land',p.x+13,p.y+PH,was);p.g=1;if(l.mi>=0)p.on=l.mi;if(l.ci>=0&&!S.cr[l.ci]){S.cr[l.ci]=.001;ev('crumble',l.x+l.w/2,l.y)}}p.vy=0}else p.g=0;
 for(const s of SPR)if(p.vy>=0&&hit(p,s)){p.y=s.y-p.h;p.vy=-1185;p.g=0;p.co=0;p.cut=0;ev('spring',s.x+s.w/2,s.y)}
 if(hit(p,PLT)){if(S.pl<PLT.secs-.2)ev('plate',PLT.x+30,PLT.y);S.pl=PLT.secs}
 for(const s of SPK)if(hit({x:p.x+4,y:p.y+8,w:18,h:PH-8},{x:s.x+4,y:s.y+6,w:s.w-8,h:14}))return die(S,'spike');
 for(const s of LIQ)if(p.y+p.h>s.y+14&&p.x+20>s.x&&p.x<s.x+s.w)return die(S,'wine');
 if(p.y>WH+60)return die(S,'pit');
 if(H.on&&!H.crash&&p.x<H.x+16)return die(S,'herd');
 const c=penPos(S.t),nx=Math.max(p.x,Math.min(c.x,p.x+26)),ny=Math.max(p.y,Math.min(c.y,p.y+PH));
 if((nx-c.x)**2+(ny-c.y)**2<PEN.r**2)hurt(S,p.x+13<c.x?-1:1);
 for(const b of S.bar)if(hit({x:p.x+3,y:p.y+4,w:20,h:PH-6},{x:b.x+5,y:b.y+6,w:30,h:32}))hurt(S,p.x+13<b.x+20?-1:1);
 for(const q of SAW){const X=sawAt(q,S.t),ax=Math.max(p.x+3,Math.min(X,p.x+23)),ay=Math.max(p.y,Math.min(q.y,p.y+PH));if((ax-X)**2+(ay-q.y)**2<23*23)hurt(S,p.x+13<X?-1:1)}
 bossStep(S,dt);if(S.dead>0)return;
 // golpe
 S.pn=Math.max(0,S.pn-dt);if(I.hp&&S.pn<=0&&p.kb<=0){S.pn=.34;S.pd=0;ev('punch',p.x+13+p.d*30,p.y+24)}
 if(S.pn>.14&&S.pn<.3&&!S.pd){const f={x:p.d>0?p.x+16:p.x-36,y:p.y-4,w:46,h:58};let got=0;
  S.bug=S.bug.filter(b=>{if(!hit(f,b))return true;got=1;ev('splat',b.x+13,b.y+11);return false});
  S.bar=S.bar.filter(b=>{if(!hit(f,b))return true;got=1;ev('crack',b.x+20,b.y+20);return false});
  PLN.forEach((q,i)=>{const o=S.pln[i];if(o.hp>0&&hit(f,{x:q.x-20,y:q.y-62,w:40,h:62})){got=1;o.hp--;o.hit=.2;ev(o.hp?'smack':'plant',q.x,q.y-40)}});
  BOX.forEach((b,i)=>{if(S.box[i]>0&&hit(f,b)){got=1;S.box[i]--;ev(S.box[i]?'smack':'break',b.x+24,p.y+20)}});
  for(const e of S.foe)if(e.s!=='gone'&&hit(f,e)){got=1;if(e.s==='charge'){ev('clank',e.x+19,e.y+20);continue}if(e.s==='ball')continue;
   e.k++;e.v=p.d*330;ev('smack',e.x+19,e.y+20);if(e.k>=3){e.k=0;setH(e,36);e.s='ball';e.t=0;ev('stomp',e.x+19,e.y)}else{e.s='stun';e.t=.5}}
  const o=S.boss;if(o.on&&o.hp>0&&hit(f,o)){got=1;if(!bossHit(S)&&o.s!=='hit')ev('clank',o.x+22,o.y+30)}
  if(got)S.pd=1}
 // plantas e insectos
 PLN.forEach((q,i)=>{const o=S.pln[i],d=Math.abs(q.x-p.x-13);if(o.hit>0)o.hit-=dt;if(o.hp<=0)return;const near=d<340&&Math.abs(q.y-p.y)<260;o.o=Math.max(0,Math.min(1,o.o+(near?3:-2)*dt));
  if(near){o.t-=dt;if(o.t<=0&&S.bug.filter(b=>b.i===i).length<2){o.t=3.4;S.bug.push({x:q.x-13,y:q.y-84,w:26,h:22,vx:0,vy:-190,t:0,i});ev('bug',q.x,q.y-70)}}});
 S.bug=S.bug.filter(b=>{b.t+=dt;const dx=p.x+13-b.x-13,dy=p.y+16-b.y-11+Math.sin(b.t*5)*34,L=Math.hypot(dx,dy)||1,v=b.t%3.2>2.2?270:140;if(b.t>.5){b.vx+=(dx/L*v-b.vx)*3.2*dt;b.vy+=(dy/L*v-b.vy)*3.2*dt}else b.vy*=1-2*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(hit(p,b)){if(p.vy>60&&p.y+PH<b.y+18){p.vy=-560;p.cut=0;ev('splat',b.x+13,b.y+11);return false}hurt(S,dx>0?1:-1);b.vx=-dx/L*260;b.vy=-200}
  return b.t<14&&Math.abs(dx)<900});
 if(S.dead>0)return;
 for(const e of S.foe){if(e.s==='gone'||!hit(p,e))continue;
  if(p.vy>0&&p.y+p.h<e.y+30){if(e.s==='ball'){p.vy=-1010;e.t=Math.min(e.t,2.2);ev('spring',e.x+19,e.y)}else{p.vy=-640;setH(e,36);e.s='ball';e.t=0;ev('stomp',e.x+19,e.y)}p.cut=0;p.g=0;p.co=0}
  else if(e.s!=='ball'&&e.s!=='stun')hurt(S,p.x+13<e.x+19?-1:1)}
 if(S.dead>0)return;
 UVA.forEach((u,i)=>{if(!S.uv[i]&&Math.abs(u.x-p.x-13)<28&&Math.abs(u.y-p.y-29)<42){S.uv[i]=1;ev('uva',u.x,u.y)}});
 STAR.forEach((u,i)=>{if(!S.st[i]&&Math.abs(u.x-p.x-13)<32&&Math.abs(u.y-p.y-29)<46){S.st[i]=1;ev('star',u.x,u.y)}});
 CPS.forEach((q,i)=>{if(i>S.cp&&p.x+13>q.x&&p.x<q.x+130&&Math.abs(p.y+PH-q.y)<190){S.cp=i;S.hp=LIVES;ev('cp',q.x,q.y)}});
 if(p.x>GOAL&&p.g){S.win=.001;ev('win',p.x,p.y)}
}
/*END*/
