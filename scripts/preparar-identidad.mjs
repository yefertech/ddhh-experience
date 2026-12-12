import { createCanvas, loadImage } from '@napi-rs/canvas'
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

// Portada social del catálogo: marca abierta, sin atribuir al portal una campaña concreta.
const hub=createCanvas(1200,630),g=hub.getContext('2d')
const hubField=g.createLinearGradient(0,0,1200,630);hubField.addColorStop(0,'#102f28');hubField.addColorStop(1,'#29574a');g.fillStyle=hubField;g.fillRect(0,0,1200,630)
for(const [x,y,r,color] of [[220,110,440,'rgba(81,140,101,.45)'],[950,505,470,'rgba(35,109,114,.55)']]){
  const light=g.createRadialGradient(x,y,0,x,y,r);light.addColorStop(0,color);light.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=light;g.fillRect(0,0,1200,630)
}
g.strokeStyle='#f6f0dd';g.globalAlpha=.25;g.lineWidth=1.5
for(let i=0;i<7;i++){g.beginPath();g.ellipse(600,315,245+i*25,120+i*12,(-24+i*8)*Math.PI/180,0,Math.PI*2);g.stroke()}
g.globalAlpha=1
for(const [x,y,rotation,color] of [[540,325,-.24,'#d6e4d0'],[660,325,.22,'#edaa80'],[600,300,0,'#f7d66b']]){
  g.save();g.translate(x,y);g.rotate(rotation);g.fillStyle=color;g.beginPath();g.roundRect(-115,-151,230,302,20);g.fill();g.strokeStyle='#153e33';g.lineWidth=3;g.stroke();g.restore()
}
g.save();g.translate(600,285);g.fillStyle='#153e33';g.beginPath();for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,r=i%2?18:75;const x=Math.cos(a)*r,y=Math.sin(a)*r;if(i===0)g.moveTo(x,y);else g.lineTo(x,y)}g.closePath();g.fill();g.restore()
g.strokeStyle='#153e33';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(543,387);g.lineTo(657,387);g.moveTo(565,407);g.lineTo(635,407);g.stroke()
await writeFile(join(out,'experiencias.jpg'),await hub.encode('jpeg',90))
