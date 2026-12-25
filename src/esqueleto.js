const JN=['hy','hx','lean','head','tR','kR','tL','kL','sR','eR','sL','eL','oR','oL','ft','tw'];
const run=(p,A=.95)=>({tR:Math.sin(p)*A+.18,kR:-(.22+1.25*Math.max(0,Math.cos(p))),tL:-Math.sin(p)*A+.18,kL:-(.22+1.25*Math.max(0,-Math.cos(p))),sR:-Math.sin(p)*A*.95,sL:Math.sin(p)*A*.95,hy:.63+Math.abs(Math.cos(p))*.055});
const BASE={hy:.665,hx:0,lean:-.03,head:0,tR:.06,kR:-.06,tL:-.05,kL:-.04,sR:.05,eR:.35,sL:.05,eL:.35,oR:.12,oL:.12,ft:0,tw:0};
function heroPose(p,S,t,hx){const sp=Math.abs(p.vx)/285;let P;if(S.dead>0)P={lean:.3,head:.4,tR:.9,kR:-1.2,tL:-.4,kL:-.6,sR:2.6,eR:.5,sL:2.8,eL:.4,oR:.6,oL:.6};
 else if(S.win){const j=Math.abs(Math.sin(t*6));P={hy:.6+j*.12,sR:2.9+Math.sin(t*12)*.15,sL:2.9-Math.sin(t*12)*.15,eR:.2,eL:.2,oR:.35,oL:.35,head:.15,tR:.25*j,kR:-.5*j,kL:-.3*j}}
 else if(!p.g)P=p.vy<0?{lean:-.12,head:.15,tR:1.25,kR:-1.35,tL:-.35,kL:-.5,sR:-.7,eR:1.4,sL:1.9,eL:1.1,oR:.2,oL:.2,ft:-.4}:{lean:-.05,head:-.1,tR:.65,kR:-.8,tL:-.15,kL:-.45,sR:1.9,eR:.6,sL:1.5,eL:.7,oR:.65,oL:.65,ft:-.2};
 else if(sp>.06)P={...run(hx/T*2.75,.42+.62*sp),lean:-.08-.17*sp,head:.10*sp,eR:1.55,eL:1.55};
 else P={hy:.655+Math.sin(t*2.6)*.008,lean:-.05+Math.sin(t*2.6)*.015,head:.03+Math.sin(t*.9)*.05,sR:.18,eR:1.1+Math.sin(t*2.6)*.05,sL:.1,eL:1+Math.sin(t*2.6)*.05,tR:.22,kR:-.3,tL:-.16,kL:-.12};
 if(S.pn>.06){const u=1-S.pn/.34,e=u<.15?-.4:ss(.12,.32,u)*(1-ss(.65,1,u));P={...P,sR:mix(-.5,1.55,Math.max(0,e)),eR:mix(2.1,.05,Math.max(0,e)),oR:.05,tw:mix(.35,-.55,Math.max(0,e)),lean:(P.lean||0)-.12*e,sL:-.4,eL:1.9}}return P}
function foePose(s,t,ph,v=1){
 if(s==='walk')return{...run(ph,.5),lean:-.08,eR:.7,eL:.7,oR:.2,oL:.2,head:-.05};
 if(s==='look')return{hy:.58,hx:-.05,lean:-.78+Math.sin(t*22)*.03,head:-.25,tR:.55+Math.sin(t*17)*.55,kR:-.95+Math.cos(t*17)*.35,tL:.15,kL:-.45,sR:.75,eR:1.5,sL:.7,eL:1.5,oR:.55,oL:.55};
 if(s==='charge'){const r=run(ph,1.1);return{...r,hy:r.hy-.09,lean:-1.0,head:.06,sR:-1.15,eR:.3,sL:-1.1,eL:.3,oR:.35,oL:.35}}
 if(s==='stun')return{hy:.62,lean:.10+Math.sin(t*6)*.13,head:Math.sin(t*6+1)*.3,sR:.2+Math.sin(t*6)*.2,sL:.2,eR:.3,eL:.3,oR:.45,oL:.45,tR:.2,kR:-.3,tL:-.2,kL:-.15};
 return BASE}
function bossPose(s,t,ph){if(s==='walk'||s==='intro'||s==='wait'){const m=s==='walk';return{...(m?run(ph,.45):{tR:.15,kR:-.12,tL:-.1}),lean:-.06,sR:.62,eR:2.15,oR:.18,sL:m?Math.sin(ph)*.4:.1,eL:.7,oL:.25,head:-.04+(m?0:Math.sin(t*3)*.05)}}
 if(s==='wind')return{lean:.22,sR:-2.4,eR:.9,oR:.2,sL:1,eL:1,tR:.35,kR:-.25,tL:-.35,kL:-.2,hy:.63};
 if(s==='swing')return{lean:-.45,sR:.75,eR:.1,oR:.05,sL:-.8,eL:.8,tR:.7,kR:-.6,tL:-.55,kL:-.15,hy:.57,tw:-.5};
 if(s==='slam')return{lean:.18,sR:2.75,eR:.35,sL:2.65,eL:.5,oR:.1,oL:.1,hy:.70,tR:.1,tL:-.1,ft:-.4,head:.2};
 if(s==='rec')return{lean:-.72,sR:1.0,eR:.15,sL:.5,eL:.6,hy:.58,tR:.65,kR:-.8,tL:-.3,kL:-.3,head:Math.sin(t*7)*.25,oR:.05};
 if(s==='toss')return{lean:.25,sR:-1.9,eR:1.2,sL:1.2,eL:.7,tR:.3,tL:-.35,kR:-.2};if(s==='thrown')return{lean:-.2,sR:1.5,eR:.15,sL:-.4,eL:.9,tR:.3,tL:-.3};
 if(s==='hit')return{lean:.55,sR:2.2,sL:2.4,oR:.7,oL:.7,head:.4,tR:.7,kR:-.5};
 if(s==='down')return{hy:.17,hx:-.1,lean:.02+Math.sin(t*2)*.02,tR:1.45,kR:-.12,tL:1.35,kL:-.05,sR:.9,eR:.35,sL:.35,eL:.4,oR:.3,oL:.4,head:-.1+Math.sin(t*2)*.06};
 if(s==='look')return{...foePose('look',t,ph),sR:-.6,eR:.6};if(s==='charge')return{...foePose('charge',t,ph),sR:-.9,eR:.2};return foePose(s,t,ph)}
// ===== Esqueleto 2D =====
const rig=(at,h)=>({a:at,h,ps:{},f:1,root:{visible:true}});
function pose(r,P,k){const q=r.ps;for(const n of JN){const v=P[n]??BASE[n];q[n]=q[n]===undefined?v:mix(q[n],v,k)}}
function drawRig(x,r,X,Yy,o={}){const A=r.a,q=r.ps,z=r.h/950*(o.z||1),h=A.kind==='hero',f=o.f??r.f,s=Math.sign(f)*Math.max(.22,Math.abs(f)),hy=(q.hy/.665)*470,far=o.nofar?A.p:A.far,sh=h?[2,-268]:[0,-262];
 x.save();x.translate(X,Yy);if(o.rot)x.rotate(o.rot);x.scale(z*s*(o.sx||1),z*(o.sy||1));x.translate(q.hx*700,-hy);
 const chain=(P1,n,ox,oy,a1,L1,a2,L2,ft)=>{const go=(O)=>{x.save();x.translate(ox,oy);x.rotate(-a1);const S1=O?A.ol[n[0]]:P1[n[0]],S2=O?A.ol[n[1]]:P1[n[1]];if(ft===undefined){put(x,S1);x.translate(0,L1);x.rotate(-a2);if(!O&&o.hold)o.hold(x);put(x,S2)}else{x.save();x.translate(0,L1);x.rotate(-a2);x.save();x.translate(0,L2);x.rotate(-ft);put(x,O?A.ol.foot:P1.foot);x.restore();put(x,S2);x.restore();put(x,S1)}x.restore()};go(1);go(0)};
 const arm=(P1,a,e,ho)=>{const kp=o.hold;if(!ho)o.hold=null;chain(P1,['uarm','farm'],sh[0],sh[1],a,h?150:154,e,0);o.hold=kp};
 x.save();x.rotate(-q.lean);arm(far,q.sL,q.eL,0);x.restore();
 chain(far,['thigh','shin'],-14,0,q.tL,212,q.kL,h?208:206,-(q.tL+q.kL)*.8+q.ft);chain(A.p,['thigh','shin'],10,0,q.tR,212,q.kR,h?208:206,-(q.tR+q.kR)*.8+q.ft);
 x.save();x.rotate(-q.lean);put(x,A.ol.torso);put(x,A.p.torso);if(h){put(x,A.ol.buff);put(x,A.p.buff)}
 const ex=o.ex||'mad';x.save();x.translate(h?16:14,h?-290:-278);x.rotate(-q.head);const hz=h?.94:.98;x.scale(hz,hz);put(x,A.hol[ex]);put(x,A.head[ex]);x.restore();if(h){x.save();x.beginPath();x.rect(-200,-318,400,200);x.clip();put(x,A.p.buff);x.restore()}
 arm(A.p,q.sR,q.eR,1);x.restore();x.restore()}
