import { block, body, display, fit, image, rect } from '../polvora/canvasTools'
import { actions, asset, logos, motifs, publicStops, publicUrl, styles } from './content'
import qrcode from '../vendor/qrcode.mjs'
export { downloadFile, zipPieces } from '../polvora/socialPieces'
type C=CanvasRenderingContext2D
export type Piece={file:File;overflow:boolean;minContrast:number}
const W=1080,H=1350,blue='#123f50',cream='#f8efd9',yellow='#f5c542',gray='#46525b'
function path(c:C,d:string,fill:string,width=0){const p=new Path2D(d);if(width){c.strokeStyle=fill;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke(p)}else{c.fillStyle=fill;c.fill(p)}}
function circle(c:C,x:number,y:number,r:number,color:string){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function road(c:C,d:string){path(c,d,'#a4b4bb',112);path(c,d,gray,96);c.save();c.setLineDash([20,20]);path(c,d,yellow,4);c.restore()}
function glyph(c:C,id:number,x:number,y:number,size:number,color:string){c.save();c.translate(x-size/2,y-size/2);c.scale(size/24,size/24);path(c,motifs[id],color,1.7);c.restore()}
function qr(c:C,x:number,y:number){const q=qrcode(0,'Q');q.addData(publicUrl,'Byte');q.make();const n=q.getModuleCount(),cell=Math.floor(260/(n+8)),off=Math.floor((280-cell*(n+8))/2)+4*cell;rect(c,x,y,280,280,'#fff');c.fillStyle=blue;for(let r=0;r<n;r++)for(let col=0;col<n;col++)if(q.isDark(r,col))c.fillRect(x+off+col*cell,y+off+r*cell,cell,cell)}
async function prepare(){await Promise.all([document.fonts.load('750 72px '+display),document.fonts.load('700 38px '+body)]);const [a,b]=await Promise.all(logos.map(image));const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const c=canvas.getContext('2d',{willReadFrequently:true});if(!c)throw Error('Canvas no disponible');return {canvas,c,a,b}}
// El contraste se mide sobre el fondo real de cada caja antes de dibujar
// el texto. Se muestrea una cuadrícula para detectar motivos que invadan la
// zona de lectura; no se confunde con una certificación de accesibilidad.
function luminance(rgb:number[]){const [r,g,b]=rgb.map(v=>{const s=v/255;return s<=.04045?s/12.92:((s+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b}
function rgb(hex:string){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))}
function ratio(a:number,b:number){return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
function copy(c:C,value:string,x:number,y:number,w:number,h:number,size:number,ink:string,align:CanvasTextAlign='center',family=body,weight=750){
 const foreground=luminance(rgb(ink)),data=c.getImageData(x,y,w,h).data
 let min=Number(c.canvas.dataset.minContrast??21)
 for(let yy=4;yy<h-4;yy+=Math.max(1,Math.floor(h/12)))for(let xx=4;xx<w-4;xx+=Math.max(1,Math.floor(w/16))){const i=(yy*w+xx)*4;min=Math.min(min,ratio(foreground,luminance([data[i],data[i+1],data[i+2]])))}
 c.canvas.dataset.minContrast=String(min)
 block(c,value,x,y,w,h,size,ink,align,family,weight)
}
function clipped(c:C,x:number,y:number,w:number,h:number,draw:()=>void){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();draw();c.restore()}
function footer(c:C,a:HTMLImageElement,b:HTMLImageElement,ink:string){copy(c,'#ElCaminoEsDeTodos',65,1154,950,40,32,ink);rect(c,0,1200,W,150,'#fff');fit(c,a,120,1215,385,118);fit(c,b,575,1215,385,118)}
async function finish(canvas:HTMLCanvasElement,name:string,type:'image/png'|'image/jpeg'):Promise<Piece>{const overflow=canvas.dataset.textOverflow==='true',minContrast=Number(canvas.dataset.minContrast??0);const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('No se pudo generar imagen')),type,.93));return {file:new File([blob],name,{type}),overflow,minContrast}}
function lines(c:C,ids:number[],x:number,y:number,w:number,h:number,ink:string,accent:string,columns=false){
 if(!ids.length)return
 const iconInk=ratio(luminance(rgb(accent)),luminance(rgb(blue)))>=4.5?blue:'#ffffff'
 if(columns){
  const cell=Math.min(w/ids.length,350),left=x+(w-cell*ids.length)/2
  ids.forEach((id,i)=>{const xx=Math.round(left+i*cell),cw=Math.floor(cell);circle(c,xx+cw/2,y+42,36,accent);glyph(c,id,xx+cw/2,y+42,39,iconInk);copy(c,actions[id],xx+10,y+88,cw-20,h-92,43,ink,'center',body,750)})
  return
 }
 const rh=Math.min(100,Math.floor(h/ids.length)),top=y+Math.floor((h-rh*ids.length)/2)
 ids.forEach((id,i)=>{const yy=top+i*rh;circle(c,x+32,yy+rh/2,27,accent);glyph(c,id,x+32,yy+rh/2,32,iconInk);copy(c,actions[id],x+76,yy+3,w-82,rh-6,45,ink,'left',body,750)})
}
function marker(c:C,x:number,y:number,ink:string){path(c,'M'+x+' '+(y-28)+'l27 27-27 27-27-27Z',ink);circle(c,x,y-1,7,ink===yellow?blue:yellow)}
function dashes(c:C,x:number,y:number,w:number,ink:string){for(let i=0;i<w;i+=40)rect(c,x+i,y,Math.min(22,w-i),3,ink,1)}
export async function personalPiece(index:number,name:string,ids:number[]):Promise<Piece>{
 const {canvas,c,a,b}=await prepare()
 const art=['bienvenida','municipio','bienvenida','bienvenida','ciclistas','peatones','municipio','municipio','motociclistas','municipio'][index]??'municipio'
 const img=await image(asset(art)),selected=Array.from(new Set(ids.filter(n=>Number.isInteger(n)&&n>=0&&n<actions.length))).slice(0,3)
 const title=(s:string,x:number,y:number,w:number,h:number,size:number,ink:string,align:CanvasTextAlign='center')=>copy(c,s,x,y,w,h,size,ink,align,display,750)
 const sign=(x:number,y:number,w:number,h:number,ink:string,align:CanvasTextAlign='center')=>copy(c,name.trim().slice(0,45)||'Mi compromiso vial',x,y,w,h,54,ink,align)
 const headline='El camino también es de todos.'
 const pale='#e3ecee',navy='#172a39',slate='#344954',goldInk='#72530e'
 let fg=blue
 switch(index){
 case 0: // Kilómetro: señal de ruta, personaje y acciones en una franja limpia.
 rect(c,0,0,W,H,blue);fg=cream
 rect(c,65,44,124,48,yellow,7);copy(c,'GACHETÁ',72,49,110,38,25,blue)
 dashes(c,220,68,790,'#4b6f7c')
 title(headline,65,110,950,157,91,cream)
 clipped(c,0,275,W,435,()=>{circle(c,540,490,202,'#28586a');road(c,'M-60 620Q440 770 1140 405');fit(c,img,160,275,760,435)})
 sign(80,730,920,100,yellow);lines(c,selected,90,843,900,296,cream,yellow);break
 case 1: // Intersección: plano urbano arriba; tres estaciones de compromiso abajo.
 rect(c,0,0,W,H,pale)
 title(headline,70,48,940,185,99,blue)
 clipped(c,0,242,W,421,()=>{road(c,'M-65 423H1145');road(c,'M540 185V710');fit(c,img,55,246,970,415)})
 rect(c,55,686,970,119,blue,12);sign(85,700,910,90,cream)
 lines(c,selected,65,829,950,305,blue,blue,true);break
 case 2: // Pasaporte: doble página superior, compromisos a todo el ancho.
 rect(c,0,0,W,H,'#e3d6b8');rect(c,36,30,1008,1120,cream,16)
 for(let i=0;i<13;i++){circle(c,36,78+i*86,8,blue);circle(c,1044,78+i*86,8,blue)}
 title(headline,85,55,910,173,89,blue)
 clipped(c,85,237,910,444,()=>{rect(c,89,245,455,429,'#e3ecee',18);fit(c,img,100,248,432,422);circle(c,814,316,51,blue);path(c,'M785 316L805 336L844 294',yellow,8)})
 title('Mi ruta segura',570,379,420,107,66,blue,'left')
 sign(570,496,420,160,blue,'left')
 dashes(c,88,709,904,'#bca77b');lines(c,selected,92,736,896,396,blue,goldInk);break
 case 3: // Señal: el rombo no cruza ni el titular ni la firma.
 rect(c,0,0,W,H,yellow);fg=cream
 title(headline,65,42,950,186,98,blue)
 clipped(c,0,234,W,478,()=>{path(c,'M540 240L825 470L540 700L255 470Z',blue);path(c,'M540 256L805 470L540 684L275 470Z','#78949b',3);fit(c,img,280,254,520,448)})
 marker(c,143,478,blue);marker(c,937,478,blue)
 sign(75,716,930,108,blue)
 rect(c,0,834,W,366,blue);lines(c,selected,90,848,900,294,cream,yellow);break
 case 4: // Ruta nocturna: cielo, faros y recorrido en bicicleta.
 rect(c,0,0,W,H,navy);fg=cream
 title(headline,65,48,950,185,98,cream)
 clipped(c,0,244,W,476,()=>{for(let i=0;i<20;i++)circle(c,65+(i*137)%950,255+(i*97)%425,i%4===0?5:2.5,'#f5c542');circle(c,830,360,78,'#efd48a');road(c,'M-50 690Q500 440 1130 680');fit(c,img,120,260,840,445)})
 sign(75,731,930,100,yellow);lines(c,selected,90,848,900,290,cream,yellow);break
 case 5: // Cebra: la escena peatonal, no una señal detrás del texto.
 rect(c,0,0,W,H,cream)
 title(headline,60,48,960,184,98,blue)
 clipped(c,0,250,W,464,()=>{rect(c,0,288,W,420,gray);for(let i=0;i<9;i++)path(c,'M'+(i*140-80)+' 700l90 0 98-400-55 0Z','#e8e7de');fit(c,img,62,255,956,450)})
 sign(70,732,940,99,blue)
 lines(c,selected,70,846,940,295,blue,blue,true);break
 case 6: // Horizonte: paisaje superior, bloque de lectura oscuro inferior.
 rect(c,0,0,W,H,'#d5e5e7');fg=cream
 title(headline,70,40,940,190,96,blue)
 clipped(c,0,235,W,485,()=>{circle(c,845,350,112,yellow);path(c,'M0 490L320 250L580 475L840 265L1080 490V725H0Z','#789a9e');path(c,'M0 600Q280 440 540 615T1080 570V725H0Z','#456f78');fit(c,img,32,265,1016,437)})
 rect(c,0,720,W,480,blue);sign(70,736,940,98,cream);lines(c,selected,90,845,900,295,cream,yellow);break
 case 7: // Retrovisor: ventana panorámica y texto debajo, como una pieza editorial.
 rect(c,0,0,W,H,slate);fg=cream
 rect(c,48,45,984,528,'#c5d9de',105);rect(c,65,62,950,494,'#dfe9e9',94)
 clipped(c,91,85,898,447,()=>{path(c,'M91 430L355 200L560 400L760 220L989 430V532H91Z','#8fabb0');fit(c,img,100,93,880,430)})
 rect(c,458,574,164,24,yellow,12)
 title(headline,70,615,940,151,87,cream);sign(75,778,930,85,yellow)
 lines(c,selected,90,872,900,267,cream,yellow);break
 case 8: // Circuito: ruta cerrada alrededor de la motocicleta, solo en la zona visual.
 rect(c,0,0,W,H,pale)
 title(headline,70,42,940,190,96,blue)
 clipped(c,0,242,W,473,()=>{road(c,'M160 633V372Q160 300 232 300H848Q920 300 920 372V633Q920 671 882 671H198Q160 671 160 633Z');fit(c,img,190,272,700,414);marker(c,160,480,yellow);marker(c,920,480,yellow)})
 sign(75,731,930,100,blue);lines(c,selected,90,844,900,297,blue,blue);break
 default: // Destino: cartel direccional, plaza y compromisos como hitos.
 rect(c,0,0,W,H,blue);fg=cream
 path(c,'M48 45H930L1032 145L930 245H48Z',yellow)
 title(headline,82,63,820,163,91,blue)
 clipped(c,0,255,W,460,()=>{circle(c,540,476,195,'#28586a');fit(c,img,35,270,1010,440)})
 sign(75,728,930,98,yellow);lines(c,selected,65,846,950,295,cream,yellow,true)
 }
 footer(c,a,b,fg);return finish(canvas,'Ruta-'+styles[index].toLowerCase()+'.png','image/png')
}
const cache=new Map<number,Promise<Piece>>()
export function socialPiece(index:number){let p=cache.get(index);if(!p){p=renderSocial(index).catch(e=>{cache.delete(index);throw e});cache.set(index,p)}return p}
async function renderSocial(index:number):Promise<Piece>{
 const s=publicStops[index],last=s.id==='destino',{canvas,c,a,b}=await prepare(),img=await image(asset(s.art))
 rect(c,0,0,W,H,s.bg)
 clipped(c,0,0,W,490,()=>{road(c,'M-60 420Q540 630 1140 330');circle(c,540,270,195,s.color+'26');fit(c,img,90,45,900,440)})
 copy(c,s.title,60,507,960,125,86,s.ink,'center',display,750)
 copy(c,s.accent,60,638,960,119,76,s.color,'center',display,750)
 copy(c,s.body,80,770,920,last?90:150,40,s.ink,'center',body,700)
 if(last){qr(c,740,865);copy(c,'Crea tu tarjeta',70,879,640,110,65,s.color,'left',display,750);copy(c,'Escanea el QR y vive el recorrido.',70,998,640,133,40,s.ink,'left',body,700)}
 else s.tips.forEach((t,i)=>{glyph(c,i,95,963+i*85+35,40,s.color);copy(c,t,145,963+i*85,850,80,39,s.ink,'left',body,750)})
 path(c,'M890 0H1080V190Z',s.color)
 const numberInk=ratio(luminance(rgb(s.color)),luminance(rgb(blue)))>=4.5?blue:'#ffffff'
 copy(c,String(index+1).padStart(2,'0')+' / '+String(publicStops.length).padStart(2,'0'),963,12,105,36,26,numberInk)
 footer(c,a,b,s.ink);return finish(canvas,'Ruta-'+String(index+1).padStart(2,'0')+'-'+s.id+'.jpg','image/jpeg')
}
