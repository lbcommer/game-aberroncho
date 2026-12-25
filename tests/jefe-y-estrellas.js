// Comprueba que el jefe cae con tres golpes y que las cinco estrellas se alcanzan
const src=require('fs').readFileSync(__dirname+'/../src/motor.js','utf8').split('/*SIM*/')[1].split('/*END*/')[0];
const M=new Function(src+';return {newGame,step,T,Y,STAR}')();const D=1/120;let mal=0;
let S=M.newGame();S.p.x=259*48;S.p.y=M.Y(9)-59;S.boss.on=1;
for(let k=0;k<3;k++){S.boss.s='rec';S.boss.t=0;S.boss.x=S.p.x+34;S.p.d=1;for(let i=0;i<60;i++)M.step(S,{hp:i==0},D);console.log('puñetazo',k+1,'vidas jefe',S.boss.hp,S.boss.s)}
if(S.boss.hp!==0)mal=1;
// estrellas: soltar al jugador en la plataforma de al lado y probar saltos al azar
const from=[[27.3,5.4],[66.7,6],[134,5.3],[175,5.5],[247,8]];
from.forEach(([x,h],n)=>{let ok=0;for(let a=0;a<400&&!ok;a++){S=M.newGame();S.p.x=x*48;S.p.y=M.Y(h)-59;S.p.inv=99;let I={};for(let i=0;i<360;i++){if(i%30==0)I={l:Math.random()<.35,r:Math.random()<.35,j:1,jp:1};M.step(S,I,D);I.jp=0;if(S.dead>0)break;if(S.st[n]){ok=1;break}}}if(!ok)mal=1;console.log('estrella',n+1,ok?'alcanzable':'NO')})

if(S&&mal)process.exit(1);
