// Genera icons/ a partir de los dibujos del juego. Necesita Playwright (npm i -D playwright)
const fs=require('fs'),{chromium}=require('playwright'),d=__dirname+'/../',r=f=>fs.readFileSync(d+'src/'+f+'.js','utf8');
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.setContent('<body></body>');
const out=await p.evaluate(src=>new Function(src)(),['motor','personajes'].map(r).join('\n')+`
noises();const big=cnv(1024,1024),x=big.getContext('2d'),at={h:foeHead(3,'mad',false),t:foeParts(3).torso};
x.fillStyle=rg(x,640,330,900,'#ffe08a',[.5,'#ffc23a'],'#f08a2a');x.fillRect(0,0,1024,1024);
x.save();x.translate(455,985);x.scale(2.62,2.62);
const cap=(s,X,Y)=>{put(x,contour(s,9,PEN2),X,Y);put(x,s,X,Y)};cap(at.t,-18,300);cap(at.h,0,18);x.restore();
const rd=(c,q)=>{const o=cnv(1024,1024),y=o.getContext('2d');y.beginPath();y.roundRect(0,0,1024,1024,q);y.clip();y.drawImage(c,0,0);return o};
const size=(c,n)=>{let s=c;while(s.width/2>=n){const h=cnv(s.width/2,s.height/2),y=h.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(s,0,0,h.width,h.height);s=h}const o=cnv(n,n),y=o.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(s,0,0,n,n);return o.toDataURL('image/png')};
const R=rd(big,210);return{'favicon-32':size(R,32),'favicon-64':size(R,64),'icon-512':size(R,512),'apple-touch-icon':size(big,180)}`);
fs.mkdirSync(d+'icons',{recursive:true});for(const n in out)fs.writeFileSync(d+'icons/'+n+'.png',Buffer.from(out[n].split(',')[1],'base64'));await b.close();console.log('icons/ listo')})();
