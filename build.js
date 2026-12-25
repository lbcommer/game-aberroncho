// Une src/ en un único index.html que funciona sin servidor ni dependencias
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/src/'+f,'utf8');
const js=['motor','personajes','esqueleto','escenario','fondos','dibujo','juego'].map(n=>r(n+'.js')).join('\n');
const {version}=require('./package.json'),icono='data:image/png;base64,'+fs.readFileSync(__dirname+'/icons/favicon-64.png').toString('base64');
fs.writeFileSync(__dirname+'/index.html',r('plantilla.html').replace('{{FAVICON}}',icono).replace('{{VERSION}}',version).replace('/*ESTILOS*/',()=>r('estilos.css').trimEnd()).replace('/*CODIGO*/',()=>js.trimEnd()));
console.log('index.html listo, v'+version);
