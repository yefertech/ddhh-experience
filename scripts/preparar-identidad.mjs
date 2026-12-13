import { createCanvas, loadImage, Path2D } from '@napi-rs/canvas'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const root = fileURLToPath(new URL('../', import.meta.url))
const out = join(root, 'public/assets/social')
await mkdir(out, { recursive: true })

// El texto fijo se convierte en trazados antes del build. No se usa fillText,
// measureText ni fuentes variables en el rasterizador del servidor.
const [family, alcaldia, escuela, lettering] = await Promise.all([
  loadImage(join(root, 'public/assets/don-civico/webp/bienvenida-800.webp')),
  loadImage(join(root, 'public/assets/identidad/alcaldia.webp')),
  loadImage(join(root, 'public/assets/identidad/escuela.webp')),
  loadImage(await readFile(join(root, 'resources/social/portada-texto.svg'))),
])
const canvas = createCanvas(1200, 630)
const ctx = canvas.getContext('2d')
const cream='#f6f0dd', gold='#f4d36e', ink='#153e33'
function circle(x,y,r,color) {
  ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()
}
function star(x,y,r,color) {
  ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+r*.23,y-r*.23);ctx.lineTo(x+r,y);ctx.lineTo(x+r*.23,y+r*.23);ctx.lineTo(x,y+r);ctx.lineTo(x-r*.23,y+r*.23);ctx.lineTo(x-r,y);ctx.lineTo(x-r*.23,y-r*.23);ctx.closePath();ctx.fillStyle=color;ctx.fill()
}
function contain(img,x,y,w,h) {
  const scale=Math.min(w/img.width,h/img.height)
  ctx.drawImage(img,x+(w-img.width*scale)/2,y+(h-img.height*scale)/2,img.width*scale,img.height*scale)
}

// Contenido esencial dentro de x=285..915: sobrevive a recortes centrados
// de formato cuadrado y 3:2 sin cortar el lema ni la familia.
const field=ctx.createLinearGradient(0,0,1200,630)
field.addColorStop(0,'#12382f');field.addColorStop(.5,'#1b4b3e');field.addColorStop(1,'#29574a')
ctx.fillStyle=field;ctx.fillRect(0,0,1200,630)
const glow=ctx.createRadialGradient(600,360,20,600,360,420)
glow.addColorStop(0,'rgba(244,211,110,.17)');glow.addColorStop(1,'rgba(244,211,110,0)')
ctx.fillStyle=glow;ctx.fillRect(0,0,1200,548)
ctx.save();ctx.globalAlpha=.17;ctx.strokeStyle=cream;ctx.lineWidth=1.5
for(let i=0;i<7;i++){
  ctx.beginPath();ctx.moveTo(-30,280+i*28);ctx.bezierCurveTo(250,190+i*30,830,610-i*23,1230,240+i*28);ctx.stroke()
}
ctx.restore()
circle(600,366,164,gold)
ctx.save();ctx.strokeStyle=cream;ctx.lineWidth=1.4;ctx.globalAlpha=.48
for(let i=0;i<3;i++){
  ctx.beginPath();ctx.ellipse(600,366,253+i*12,118+i*12,(-20+i*20)*Math.PI/180,0,Math.PI*2)
  ctx.setLineDash(i===1?[3,7]:[]);ctx.stroke()
}
ctx.restore()
star(337,270,15,gold);star(863,286,18,cream);star(319,480,10,cream);star(894,465,12,gold)
// Mantener la proporción de la imagen original y recortar solo su transparencia.
const cropTop=family.height*.115, cropHeight=family.height*.73
const imageWidth=500, imageHeight=imageWidth*cropHeight/family.width
ctx.drawImage(family,0,cropTop,family.width,cropHeight,350,197,imageWidth,imageHeight)
ctx.drawImage(lettering,0,0,1200,630)

// Logos originales centrados: legibles también en el recorte cuadrado.
ctx.fillStyle='#fff';ctx.fillRect(0,548,1200,82)
contain(alcaldia,330,556,250,66)
contain(escuela,620,556,250,66)
ctx.fillStyle='#dce3df';ctx.fillRect(599,565,1,48)
const jpeg=await canvas.encode('jpeg',90)
await writeFile(join(out,'ddhh-gacheta-2026-v2.jpg'),jpeg)
// Mantener el recurso anterior para clientes que conservan su URL en caché.
await writeFile(join(out,'ddhh-gacheta-2026.jpg'),jpeg)

const iconSvg = await readFile(join(root,'public/favicon.svg'))
const icon = await loadImage(iconSvg)
for(const [file,size] of [['favicon-32.png',32],['apple-touch-icon.png',180]]){
  const image=createCanvas(size,size)
  const g=image.getContext('2d')
  if(size===180){g.fillStyle=ink;g.fillRect(0,0,size,size)}
  g.drawImage(icon,0,0,size,size)
  await writeFile(join(out,file),await image.encode('png'))
}
console.log('Identidad social: JPEG 1200×630 ('+Math.round(jpeg.length/1024)+' KB), favicon 32 y Apple 180 preparados.')


/* Portadas de NarrUX: fotografías reveladas, cintas y campo ambiental.
   La composición central (x 285..915) protege la marca en recortes cuadrados. */
const hub=createCanvas(1200,630),g=hub.getContext('2d')
function ambient(context){
  const field=context.createLinearGradient(0,0,1200,630);field.addColorStop(0,'#102f28');field.addColorStop(1,'#29574a');context.fillStyle=field;context.fillRect(0,0,1200,630)
  for(const [x,y,r,color] of [[220,110,440,'rgba(81,140,101,.45)'],[950,505,470,'rgba(35,109,114,.55)'],[680,580,380,'rgba(170,153,80,.19)']]){
    const light=context.createRadialGradient(x,y,0,x,y,r);light.addColorStop(0,color);light.addColorStop(1,'rgba(0,0,0,0)');context.fillStyle=light;context.fillRect(0,0,1200,630)
  }
  context.save();context.strokeStyle='#f6f0dd';context.globalAlpha=.19;context.lineWidth=1.4
  for(let i=0;i<7;i++){context.beginPath();context.ellipse(600,340,245+i*25,120+i*12,(-24+i*8)*Math.PI/180,0,Math.PI*2);context.stroke()}
  context.restore()
}
function photo(context,x,y,angle,color,kind){
  context.save();context.translate(x,y);context.rotate(angle)
  context.fillStyle='rgba(8,29,26,.32)';context.fillRect(-90,-104,190,248)
  context.fillStyle=cream;context.fillRect(-96,-116,192,248)
  context.fillStyle=color;context.fillRect(-84,-104,168,173)
  context.fillStyle=ink;context.strokeStyle=ink;context.lineWidth=4
  if(kind===0){context.beginPath();context.moveTo(-76,54);context.lineTo(-28,-37);context.lineTo(5,7);context.lineTo(42,-15);context.lineTo(76,54);context.closePath();context.fill()}
  if(kind===1){context.beginPath();for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,r=i%2?15:62;const px=Math.cos(a)*r,py=-19+Math.sin(a)*r;if(i===0)context.moveTo(px,py);else context.lineTo(px,py)}context.closePath();context.fill()}
  if(kind===2){context.beginPath();context.arc(0,-19,48,0,Math.PI*2);context.stroke();context.beginPath();context.ellipse(0,-19,70,24,-.4,0,Math.PI*2);context.stroke()}
  context.lineWidth=3;context.lineCap='round';context.beginPath();context.moveTo(-37,88);context.lineTo(37,88);context.moveTo(-22,101);context.lineTo(22,101);context.stroke()
  context.fillStyle='rgba(166,197,202,.90)';context.beginPath();context.moveTo(-36,-129);context.lineTo(35,-125);context.lineTo(33,-101);context.lineTo(-39,-105);context.closePath();context.fill()
  context.restore()
}
ambient(g)
const brand=await loadImage(await readFile(join(root,'resources/social/narrux-wordmark.svg')))
g.drawImage(brand,365,49,470,129)
photo(g,412,360,-.18,'#c9dfea',0)
photo(g,788,360,.18,'#d3e5ca',2)
photo(g,600,330,.045,'#f7d66b',1)
const hubJpeg=await hub.encode('jpeg',90)
await writeFile(join(out,'narrux-v1.jpg'),hubJpeg)
await writeFile(join(out,'experiencias.jpg'),hubJpeg)
// DDHH conserva su rotulación y sus logos propios; ahora la familia es
// una fotografía sobre papel. Se mantienen intactos los JPEG v2 y anterior.
const dd=createCanvas(1200,630),d=dd.getContext('2d')
ambient(d)
d.drawImage(lettering,0,0,1200,630)
d.save();d.translate(600,365);d.rotate(-.025)
d.fillStyle='rgba(8,29,26,.35)';d.fillRect(-268,-155,550,333)
d.fillStyle=cream;d.fillRect(-275,-164,550,333)
d.fillStyle='#245344';d.fillRect(-262,-151,524,282)
d.save();d.beginPath();d.rect(-262,-151,524,282);d.clip()
d.fillStyle=gold;d.beginPath();d.arc(0,-5,128,0,Math.PI*2);d.fill()
d.strokeStyle='#f6f0dd';d.globalAlpha=.4;d.lineWidth=1.4
for(let i=0;i<3;i++){d.beginPath();d.ellipse(0,-5,203+i*9,87+i*8,(-20+i*20)*Math.PI/180,0,Math.PI*2);d.stroke()}
d.globalAlpha=1
const fw=460,fh=fw*cropHeight/family.width
d.drawImage(family,0,cropTop,family.width,cropHeight,-fw/2,-fh/2+7,fw,fh)
d.restore()
d.fillStyle='#a6c5ca';d.globalAlpha=.88;d.fillRect(-46,-175,92,23);d.globalAlpha=1
d.strokeStyle='#416756';d.lineWidth=2;d.beginPath();d.moveTo(-35,148);d.lineTo(35,148);d.stroke();d.restore()
// Área institucional separada del papel, sin cambiar los logos.
d.fillStyle='#fff';d.fillRect(0,548,1200,82)
function fit(context,img,x,y,w,h){const scale=Math.min(w/img.width,h/img.height);context.drawImage(img,x+(w-img.width*scale)/2,y+(h-img.height*scale)/2,img.width*scale,img.height*scale)}
fit(d,alcaldia,330,556,250,66);fit(d,escuela,620,556,250,66)
d.fillStyle='#dce3df';d.fillRect(599,565,1,48)
await writeFile(join(out,'ddhh-gacheta-2026-v3.jpg'),await dd.encode('jpeg',90))
const portalIcon=await loadImage(await readFile(join(root,'public/portal.svg')))
for(const [file,size] of [['narrux-favicon-32.png',32],['narrux-apple-touch-icon.png',180]]){
  const image=createCanvas(size,size);const context=image.getContext('2d')
  context.fillStyle=ink;context.fillRect(0,0,size,size);context.drawImage(portalIcon,0,0,size,size)
  await writeFile(join(out,file),await image.encode('png'))
}
console.log('NarrUX: portadas JPEG 1200×630 e iconos propios preparados.')

// La portada definitiva se conserva si se han incorporado los assets locales.
try{await readFile(join(out,'polvora-gacheta-v1.jpg'))}catch{
 const campaign=createCanvas(1200,630),pc=campaign.getContext('2d');pc.fillStyle='#57332d';pc.fillRect(0,0,1200,630);
 const symbol=await loadImage(join(root,'public/assets/polvora/respaldo.svg'));pc.drawImage(symbol,300,15,600,600);
 await writeFile(join(out,'polvora-gacheta-v1.jpg'),await campaign.encode('jpeg',90));
}

// Portada nocturna de la nueva colección. La v1 se conserva para cachés.
const pol2=createCanvas(1200,630),p2=pol2.getContext('2d')
p2.fillStyle='#182b40';p2.fillRect(0,0,1200,630)
const pglow=p2.createRadialGradient(600,310,0,600,310,410);pglow.addColorStop(0,'#886039');pglow.addColorStop(1,'#182b40');p2.fillStyle=pglow;p2.fillRect(0,0,1200,548)
p2.strokeStyle='#bd9566';p2.lineWidth=3;p2.beginPath();p2.moveTo(0,35);p2.quadraticCurveTo(600,215,1200,35);p2.stroke()
for(let i=0;i<11;i++){const x=50+i*110,y=35+90*(1-((x-600)/600)**2);p2.fillStyle='#ffd37a';p2.beginPath();p2.arc(x,y+10,9,0,Math.PI*2);p2.fill()}
const lantern=await loadImage(join(root,'public/assets/polvora/farol.webp'))
fit(p2,lantern,340,165,520,370)
const pGlyphs={S:'M28 5H6V22H28V39H6',I:'M5 5H29M17 5V39M5 39H29',N:'M5 39V5L29 39V5',P:'M5 39V5H28V22H5','Ó':'M5 8H29V39H5ZM16 4L23 0',L:'M5 5V39H29',V:'M5 5L17 39L29 5',O:'M5 5H29V39H5Z',R:'M5 39V5H28V22H5M17 22L29 39',A:'M5 39L17 5L29 39M9 28H25'}
p2.save();p2.translate(342,100);p2.strokeStyle='#fff4df';p2.lineWidth=3.6;p2.lineCap='round';p2.lineJoin='round'
for(const [i,ch] of Array.from('SIN PÓLVORA').entries()){if(ch===' ')continue;const path=new Path2D(pGlyphs[ch]);p2.save();p2.translate(i*47,0);p2.stroke(path);p2.restore()}
p2.restore()
p2.fillStyle='#fff';p2.fillRect(0,548,1200,82);fit(p2,alcaldia,330,556,250,66);fit(p2,escuela,620,556,250,66)
p2.fillStyle='#dce3df';p2.fillRect(599,565,1,48)
await writeFile(join(out,'polvora-gacheta-v2.jpg'),await pol2.encode('jpeg',88))

// Portada social de Gachetá: composición propia con el paisaje y Don Cívico.
const city=createCanvas(1200,630),cc=city.getContext('2d')
const [town,guide]=await Promise.all([loadImage(join(root,'public/assets/ciudadania/municipio.webp')),loadImage(join(root,'public/assets/ciudadania/bienvenida.webp'))])
cc.fillStyle='#344630';cc.fillRect(0,0,1200,630)
cc.fillStyle='#e9b861';cc.beginPath();cc.arc(775,235,180,0,Math.PI*2);cc.fill()
fit(cc,town,75,205,1050,340);fit(cc,guide,685,92,300,437)
// Texto vectorial monolineal: no depende de las fuentes del servidor.
const cityGlyph={G:'M28 9L23 5H9L5 10V34L10 39H29V23H18',A:'M5 39L17 5L29 39M9 28H25',C:'M29 5H10L5 10V34L10 39H29',H:'M5 5V39M29 5V39M5 22H29',E:'M29 5H5V39H29M5 22H25',T:'M3 5H31M17 5V39','Á':'M5 39L17 8L29 39M9 28H25M17 5L23 0',M:'M5 39V5L17 23L29 5V39',P:'M5 39V5H29V22H5',I:'M5 5H29M17 5V39M5 39H29',Z:'M5 5H29L5 39H29',O:'M5 5H29V39H5Z',R:'M5 39V5H29V22H5M17 22L29 39'}
for(const [line,x,y,scale,color] of [['GACHETÁ',320,45,1.55,'#fff4dc'],['EMPIEZA POR TI',318,122,.93,'#f5d18b']]){cc.save();cc.translate(x,y);cc.scale(scale,scale);cc.strokeStyle=color;cc.lineWidth=3.1;cc.lineCap='round';cc.lineJoin='round';for(const [i,ch] of Array.from(line).entries()){if(ch===' ')continue;cc.save();cc.translate(i*40,0);cc.stroke(new Path2D(cityGlyph[ch]));cc.restore()}cc.restore()}
cc.fillStyle='#fff';cc.fillRect(0,548,1200,82);fit(cc,alcaldia,330,556,250,66);fit(cc,escuela,620,556,250,66)
await writeFile(join(out,'gacheta-ciudadania-v2.jpg'),await city.encode('jpeg',88))

// Portada de movilidad: carretera vectorial y personaje original.
const vialCover=createCanvas(1200,630),vc=vialCover.getContext('2d')
const vialGuide=await loadImage(join(root,'public/assets/seguridad-vial/bienvenida.webp'))
vc.fillStyle='#123f50';vc.fillRect(0,0,1200,630);vc.fillStyle='#f5c542';vc.beginPath();vc.arc(930,240,205,0,Math.PI*2);vc.fill()
for(const [color,width] of [['#d5e0e5',100],['#46525b',88],['#f5c542',4]]){vc.strokeStyle=color;vc.lineWidth=width;vc.setLineDash(width===4?[18,15]:[]);vc.beginPath();vc.moveTo(-30,505);vc.bezierCurveTo(350,315,800,555,1230,360);vc.stroke()}
vc.setLineDash([]);fit(vc,vialGuide,695,35,475,505)
vc.textAlign='left';vc.textBaseline='middle';vc.fillStyle='#fff4dd';vc.font='bold 76px sans-serif';vc.fillText('El camino',65,135,625);vc.fillStyle='#f5c542';vc.font='bold 63px sans-serif';vc.fillText('también es',65,220,625);vc.fillText('de todos.',65,295,625);vc.fillStyle='#fff4dd';vc.font='bold 30px sans-serif';vc.fillText('Compartimos la vía, cuidamos la vida.',65,385,625)
vc.fillStyle='#fff';vc.fillRect(0,548,1200,82);fit(vc,alcaldia,330,556,250,66);fit(vc,escuela,620,556,250,66)
await writeFile(join(out,'seguridad-vial-v1.jpg'),await vialCover.encode('jpeg',88))

// Bienestar animal: portada independiente, sin modificar las demás campañas.
const animalCover=createCanvas(1200,630),ac=animalCover.getContext('2d')
const animalGuide=await loadImage(join(root,'public/assets/bienestar-animal/bienvenida.webp'))
ac.fillStyle='#F2E5D1';ac.fillRect(0,0,1200,630);ac.fillStyle='#D8A18A';ac.beginPath();ac.arc(925,240,205,0,Math.PI*2);ac.fill();ac.fillStyle='#879C7D';ac.beginPath();ac.moveTo(0,470);ac.bezierCurveTo(330,385,820,555,1200,410);ac.lineTo(1200,548);ac.lineTo(0,548);ac.closePath();ac.fill();fit(ac,animalGuide,640,30,530,510)
ac.textAlign='left';ac.textBaseline='middle';ac.fillStyle='#49372D';ac.font='bold 76px sans-serif';ac.fillText('Ellos también',65,150,590);ac.fillStyle='#984B35';ac.fillText('son familia.',65,235,590);ac.fillStyle='#49372D';ac.font='bold 31px sans-serif';ac.fillText('Una vida que cuidamos.',65,330,580);ac.font='bold 22px sans-serif';ac.fillText('Gachetá · Bienestar animal',65,380,580)
ac.fillStyle='#fff';ac.fillRect(0,548,1200,82);fit(ac,alcaldia,330,556,250,66);fit(ac,escuela,620,556,250,66)
await writeFile(join(out,'bienestar-animal-v1.jpg'),await animalCover.encode('jpeg',88))

// Portada social de salud mental, con el personaje de la nueva colección.
const mentalCover=createCanvas(1200,630),mc=mentalCover.getContext('2d')
const mentalGuide=await loadImage(join(root,'public/assets/salud-mental/bienvenida.webp'))
mc.fillStyle='#F6EBD8';mc.fillRect(0,0,1200,630);mc.fillStyle='#B9A6D9';mc.beginPath();mc.arc(925,247,220,0,Math.PI*2);mc.fill()
mc.fillStyle='#A8C8DC';mc.beginPath();mc.moveTo(0,450);mc.bezierCurveTo(330,375,820,550,1200,410);mc.lineTo(1200,548);mc.lineTo(0,548);mc.closePath();mc.fill()
mc.strokeStyle='#645080';mc.lineWidth=3;for(let i=0;i<3;i++){mc.beginPath();mc.arc(930,247,230+i*14,Math.PI*.92,Math.PI*1.55);mc.stroke()}
fit(mc,mentalGuide,655,24,515,518)
mc.textAlign='left';mc.textBaseline='middle';mc.fillStyle='#39334C';mc.font='bold 88px sans-serif';mc.fillText('Está bien',65,146,590);mc.fillStyle='#645080';mc.fillText('hablar.',65,245,590);mc.fillStyle='#39334C';mc.font='bold 35px sans-serif';mc.fillText('Lo que sientes importa.',65,341,580);mc.font='bold 24px sans-serif';mc.fillText('Gachetá · Salud mental',65,395,580)
mc.fillStyle='#fff';mc.fillRect(0,548,1200,82);fit(mc,alcaldia,330,556,250,66);fit(mc,escuela,620,556,250,66)
await writeFile(join(out,'salud-mental-v1.jpg'),await mentalCover.encode('jpeg',88))
