// Go-Explore: comprueba que el mapa se puede completar de principio a fin
const fs=require('fs');const src=fs.readFileSync(__dirname+'/../src/motor.js','utf8').split('/*SIM*/')[1].split('/*END*/')[0];
const M=new Function(src+';return {newGame,step,T,CPS,clr(){EV.length=0}}')();
let seed=7;const R=()=>(seed=(seed*1664525+1013904223)>>>0)/2**32;
const cells=new Map(),key=S=>[(S.p.x/48)|0,(S.p.y/48)|0,S.cp,S.gate.br,S.pl>0?1:0,S.box,,S.herd.on,S.boss.hp,S.boss.on&&S.boss.s].join();
cells.set('s',{s:JSON.stringify(M.newGame()),n:0,x:0,hp:3});let best=0,it=0,t0=Date.now();
outer:while(Date.now()-t0<200000){it++;
 const L=[...cells.values()];let c=null,b=-1;for(let i=0;i<14;i++){const q=L[L.length-1-((R()**2.5*L.length)|0)];const v=(1+q.x/3000)/Math.sqrt(1+q.n)*(0.5+R());if(v>b)b=v,c=q}
 c.n++;const S=JSON.parse(c.s);let I={r:1};const d0=S.deaths;
 for(let k=0;k<14;k++){const q=R();I={r:q<.72,l:q>.88,j:R()<.55};const hh=R()<.35;let jp=I.j;const n=10+(R()*22|0);
  for(let i=0;i<n;i++){M.step(S,{...I,jp:jp&&i==0,hp:hh&&i%22==0},1/60);if(S.deaths>d0)continue outer;if(S.win){console.log('META alcanzada',(S.time).toFixed(1)+'s','it',it,((Date.now()-t0)/1000|0)+'s reales, deaths',S.deaths);process.exit()}}
  M.clr();const K=key(S);const o=cells.get(K);if(!o||o.hp<S.hp)cells.set(K,{s:JSON.stringify(S),n:0,x:S.p.x+(3-S.boss.hp)*2500,hp:S.hp});
  if(S.p.x>best+240){best=S.p.x;console.log('tile',(best/48).toFixed(0),'cp',S.cp,'hp',S.hp,'t',S.time.toFixed(0))}}
}
console.log('No se ha llegado a la meta. Casilla máxima:',(best/48).toFixed(0));process.exit(1);
