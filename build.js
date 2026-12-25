// Une src/ en un único index.html que funciona sin servidor ni dependencias
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/src/'+f,'utf8');
const js=['motor','personajes','esqueleto','escenario','fondos','dibujo','juego'].map(n=>r(n+'.js')).join('\n');
fs.writeFileSync(__dirname+'/index.html',r('plantilla.html').replace('/*ESTILOS*/',()=>r('estilos.css').trimEnd()).replace('/*CODIGO*/',()=>js.trimEnd()));
console.log('index.html listo');
