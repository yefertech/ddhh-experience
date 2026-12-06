import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const root = fileURLToPath(new URL('../', import.meta.url))
const out = join(root, 'public/assets/social')
await mkdir(out, { recursive: true })

// Fuentes locales: no se consulta ninguna API ni se descarga nada durante el render.
const display = GlobalFonts.registerFromPath(join(root, 'node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2'), 'DDHH Display')
const body = GlobalFonts.registerFromPath(join(root, 'node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2'), 'DDHH Body')
if (!display || !body) console.warn('Identidad social: la plataforma no pudo registrar alguna fuente WOFF2; se usará su alternativa sans-serif.')
const displayFont = display ? '"DDHH Display", sans-serif' : 'sans-serif'
const bodyFont = body ? '"DDHH Body", sans-serif' : 'sans-serif'
const [family, alcaldia, escuela] = await Promise.all([
  loadImage(join(root, 'public/assets/don-civico/webp/bienvenida-800.webp')),
  loadImage(join(root, 'public/assets/identidad/alcaldia.webp')),
  loadImage(join(root, 'public/assets/identidad/escuela.webp')),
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
function text(value,x,y,size,weight,color,font=displayFont,maxWidth=550) {
  ctx.font=weight+' '+size+'px '+font
  while(ctx.measureText(value).width>maxWidth&&size>14)ctx.font=weight+' '+(--size)+'px '+font
  ctx.fillStyle=color;ctx.fillText(value,x,y)
}
function contain(img,x,y,w,h) {
  const scale=Math.min(w/img.width,h/img.height)
  ctx.drawImage(img,x+(w-img.width*scale)/2,y+(h-img.height*scale)/2,img.width*scale,img.height*scale)
}

// Portada horizontal: gran mensaje a la izquierda, familia y órbitas a la derecha.
const field=ctx.createLinearGradient(0,0,1200,630)
field.addColorStop(0,'#12382f');field.addColorStop(.62,'#1b4b3e');field.addColorStop(1,'#29574a')
ctx.fillStyle=field;ctx.fillRect(0,0,1200,630)
const glow=ctx.createRadialGradient(900,190,0,900,190,420)
glow.addColorStop(0,'rgba(244,211,110,.17)');glow.addColorStop(1,'rgba(244,211,110,0)')
ctx.fillStyle=glow;ctx.fillRect(0,0,1200,540)
ctx.save();ctx.globalAlpha=.15;ctx.strokeStyle=cream;ctx.lineWidth=1.3
for(let i=0;i<7;i++){
  ctx.beginPath();ctx.moveTo(-40,445+i*12);ctx.bezierCurveTo(230,347+i*14,409,565+i*7,1240,356+i*14);ctx.stroke()
}
ctx.restore()
circle(899,254,197,gold)
ctx.save();ctx.strokeStyle=cream;ctx.lineWidth=1.2;ctx.globalAlpha=.5
for(let i=0;i<4;i++){
  ctx.beginPath();ctx.ellipse(899,254,217+i*7,130+i*9,(-30+i*21)*Math.PI/180,0,Math.PI*2)
  ctx.setLineDash(i%2?[3,6]:[]);ctx.stroke()
}
ctx.restore()
star(1068,88,21,cream);star(678,211,12,cream);star(1118,402,15,gold);star(642,440,9,gold)
circle(686,112,3,gold);circle(1124,148,4,cream)
// La ilustración original es cuadrada con margen transparente arriba y abajo.
ctx.drawImage(family,0,100,family.width, family.height-190, 613,104,550,419.375)
text('GACHETÁ  /  10 DE DICIEMBRE DE 2026',64,78,23,750,gold,bodyFont,535)
text('Diferentes',64,169,78,700,cream,displayFont,540)
text('historias.',64,251,78,700,cream,displayFont,540)
text('Los mismos',64,333,78,700,gold,displayFont,540)
text('derechos.',64,415,78,700,gold,displayFont,540)
text('Descubre tus derechos junto a Don Cívico.',67,468,26,650,cream,bodyFont,535)
text('Vive la experiencia · Crea tu tarjeta',67,504,24,750,cream,bodyFont,535)
// Pie de marca en blanco para preservar la legibilidad de ambos logos originales.
ctx.fillStyle='#fff';ctx.fillRect(0,540,1200,90)
contain(alcaldia,62,548,225,72)
contain(escuela,314,548,225,72)
text('Día Internacional de los Derechos Humanos',645,573,22,750,ink,bodyFont,490)
text('#DDHHGacheta',645,604,25,800,ink,displayFont,490)
const jpeg=await canvas.encode('jpeg',88)
await writeFile(join(out,'ddhh-gacheta-2026.jpg'),jpeg)

const iconSvg=await readFile(join(root,'public/favicon.svg'))
const icon=await loadImage(iconSvg)
for(const [file,size] of [['favicon-32.png',32],['apple-touch-icon.png',180]]){
  const image=createCanvas(size,size)
  const g=image.getContext('2d')
  // Fondo opaco en Apple para que iOS aplique su propia máscara.
  if(size===180){g.fillStyle=ink;g.fillRect(0,0,size,size)}
  g.drawImage(icon,0,0,size,size)
  await writeFile(join(out,file),await image.encode('png'))
}
console.log('Identidad social: JPEG 1200×630 ('+Math.round(jpeg.length/1024)+' KB), favicon 32 y Apple 180 preparados.')
