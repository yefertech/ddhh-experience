import { scenes } from './content'
import { POLVORA_PUBLIC_URL } from '../portal/catalog'
import qrcode from '../vendor/qrcode.mjs'
import { imagePath, logos } from './Artwork'
import { display, body, image, fit, text, rect, star, block } from './canvasTools'

export const socialWidth=1080, socialHeight=1350
export type SocialPiece={file:File;overflow:boolean}
const names=['bienvenida','prevencion','infancia','animales','convivencia','emergencias','celebracion','compromiso','cierre']
const cache=new Map<number,Promise<SocialPiece>>()
function line(c:CanvasRenderingContext2D,d:string,color:string,w=4){c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(new Path2D(d))}
function circle(c:CanvasRenderingContext2D,x:number,y:number,r:number,color:string){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function lights(c:CanvasRenderingContext2D,color:string){line(c,'M-20 12Q540 240 1100 12',color,4);for(let i=0;i<9;i++){const x=50+i*122,y=12+114*(1-((x-540)/560)**2);line(c,'M'+x+' '+y+'v25',color,3);circle(c,x,y+34,26,color+'22');circle(c,x,y+34,11,color)}}
function pictograms(c:CanvasRenderingContext2D,color:string){
 line(c,'M540 26L645 209H435Z',color,7);line(c,'M540 84v63',color,8);circle(c,540,177,8,color)
 line(c,'M540 222V246M267 275V246H813V275',color+'77',4)
 const icons=['M-20 22L-31-4Q-34-13-26-15L-17-4V-35Q-17-44-10-44T-3-35V-16V-43Q-3-50 4-50T11-43V-18V-35Q11-43 18-43T25-35V-13V-25Q25-32 32-32T39-25V7Q39 27 21 31H1Z','M-34-8Q0-42 34-8Q0 26-34-8ZM11-8a11 11 0 1 0-22 0a11 11 0 1 0 22 0','M-16 15Q-27-2-23-19Q-18-40 5-39Q28-38 28-15Q28 0 13 10L5 24Q-1 34-11 28Q-16 24-16 15ZM-7-7Q-10-24 5-24Q17-24 15-12Q13-6 4-2']
 for(let i=0;i<3;i++){const x=267+i*273;rect(c,x-119,276,238,170,'#fff3df',22);c.save();c.translate(x,340);c.scale(1.3,1.3);line(c,icons[i],color,3);c.restore();text(c,['Manos','Ojos','Audición'][i],x,417,29,'#542f29',210)}
}
function sceneArt(c:CanvasRenderingContext2D,index:number,art:HTMLImageElement|null,x:number,y:number,w:number,h:number){
 const s=scenes[index],a=s.highlight
 const scale=Math.min(w/1080,h/480)
 c.save();c.translate(x+(w-1080*scale)/2,y+(h-480*scale)/2);c.scale(scale,scale)
 const glow=c.createRadialGradient(540,245,30,540,245,510);glow.addColorStop(0,a+'3b');glow.addColorStop(1,a+'00');c.fillStyle=glow;c.fillRect(0,0,1080,480)
 if(s.id==='risk')pictograms(c,a)
 else{
  if(s.id==='welcome'||s.id==='celebrate'){lights(c,a);line(c,'M95 414Q270 346 540 419T985 400',a+'99',3)}
  else if(s.id==='children'||s.id==='pets'){line(c,'M180 246L540 32L900 246M245 208V450H835V208M470 450V327H610V450',a+'88',5);line(c,'M310 250h90v80h-90ZM680 250h90v80h-90Z',a+'77',4)}
  else if(s.id==='community'){for(let i=0;i<3;i++)line(c,'M55 '+(90+i*40)+'Q155 '+(12+i*40)+' 255 '+(90+i*40)+'T455 '+(90+i*40)+'T655 '+(90+i*40)+'T855 '+(90+i*40)+'T1055 '+(90+i*40),a+'66',4)}
  else if(s.id==='emergency'){rect(c,135,75,520,350,'#fff4df88',25);line(c,'M285 75V35H505V75M185 165H600M185 260H600M185 355H600',a+'99',4);for(let i=0;i<3;i++)line(c,'M200 '+(137+i*95)+'l15 15 27-33',a,6)}
  else if(s.id==='pledge'){circle(c,540,240,195,a+'14');line(c,'M540 240L540 55M540 240L290 345M540 240L790 345',a+'88',4);for(const [px,py] of [[540,70],[290,345],[790,345]]){circle(c,px,py,64,'#fff7e6');line(c,'M'+(px-23)+' '+py+'l16 16 31-35',a,7)}circle(c,540,240,77,a);line(c,'M507 241l24 24 45-53','#fff7e6',10)}
  else{line(c,'M250 38H830V442H250Z',a+'77',5);line(c,'M230 90L290 30M790 450L850 390',a+'99',4)}
  if(art){const wide=s.id==='community'||s.id==='celebrate'||s.id==='closing';fit(c,art,wide?185:270,40,wide?710:540,430)}
  for(const [px,py,rr] of [[120,150,17],[930,135,22],[175,385,12],[895,395,16]])star(c,px,py,rr,a)
 }
 c.restore()
}
// QR de alto contraste y módulos enteros; cuatro módulos blancos de margen.
function campaignQr(c:CanvasRenderingContext2D){
 const code=qrcode(0,'Q');code.addData(POLVORA_PUBLIC_URL,'Byte');code.make()
 const modules=code.getModuleCount(),cell=Math.floor(280/(modules+8)),size=(modules+8)*cell
 const x=740+Math.floor((280-size)/2),y=817+Math.floor((280-size)/2)
 c.fillStyle='#ffffff';c.fillRect(732,809,296,296)
 c.fillStyle='#18212b'
 for(let row=0;row<modules;row++)for(let col=0;col<modules;col++)if(code.isDark(row,col))c.fillRect(x+(col+4)*cell,y+(row+4)*cell,cell,cell)
}
function cornerNumber(c:CanvasRenderingContext2D,index:number,accent:string,ink:string){
 c.fillStyle=accent;c.beginPath();c.moveTo(888,0);c.lineTo(1080,0);c.lineTo(1080,192);c.closePath();c.fill()
 text(c,String(index+1).padStart(2,'0')+' / '+String(scenes.length).padStart(2,'0'),1016,31,27,ink,100)
}
async function createPiece(index:number):Promise<SocialPiece>{
 const s=scenes[index]
 await Promise.all([document.fonts.load('750 72px '+display),document.fonts.load('650 38px '+body)])
 const [alcaldia,escuela,art]=await Promise.all([image(logos[0]),image(logos[1]),s.id==='risk'||s.id==='pledge'?Promise.resolve(null):image(imagePath(s.image))])
 const canvas=document.createElement('canvas');canvas.width=socialWidth;canvas.height=socialHeight
 const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas no disponible')
 const c:CanvasRenderingContext2D=ctx
 rect(c,0,0,1080,1350,s.color)
 const g=c.createRadialGradient(170,420,30,170,420,850);g.addColorStop(0,s.highlight+'39');g.addColorStop(1,s.highlight+'00');c.fillStyle=g;c.fillRect(0,0,1080,1200)
 circle(c,1060,930,350,s.highlight+'0c')
 // Misma escena, en composición editorial 4:5, sin controles de la web.
 const dense=s.id==='emergency',hasItems=s.items.length>0,closing=s.id==='closing'
 const artTop=closing?85:90
 const artHeight=closing?355:dense?345:hasItems?430:530
 // Ilustración dentro de una zona segura, fuera de la esquina numerada.
 sceneArt(c,index,art,36,artTop,1008,artHeight)
 const top=artTop+artHeight
 const titleH=closing?88:dense?78:hasItems?90:108
 block(c,s.title,62,top,956,titleH,hasItems?76:84,s.ink,'center',display,750)
 block(c,s.accent,62,top+titleH,956,titleH,hasItems?76:84,s.highlight,'center',display,750)
 const bodyTop=top+2*titleH+10
 const bodyH=closing?136:dense?185:hasItems?158:180
 block(c,s.body,90,bodyTop,900,bodyH,dense?39:42,s.ink,'center',body,650)
 if(closing){
  // La última pieza convierte el mensaje en una invitación al recorrido real.
  block(c,'Crea tu tarjeta.',83,809,615,115,63,s.highlight,'left',display,750)
  block(c,'Escanea el QR, elige tus compromisos y comparte tu mensaje.',83,929,610,164,39,s.ink,'left',body,700)
  campaignQr(c)
 }else if(hasItems){
  const rowTop=bodyTop+bodyH+8, rowH=(1136-rowTop)/s.items.length
  s.items.forEach((item,i)=>{const yy=rowTop+i*rowH;circle(c,99,yy+rowH/2,17,s.highlight);line(c,'M90 '+(yy+rowH/2)+'l7 7 12-14','#fff7e6',3.5);block(c,item,132,yy+2,860,rowH-4,dense?35:37,s.ink,'left',body,750)})
 }else{
  // Las escenas interactivas tienen una invitación pública, nunca un nombre guardado.
  const invitation=s.id==='pledge'?'Elige tus compromisos en la experiencia.':s.id==='welcome'?'Celebremos la vida.':'Más recuerdos, menos riesgos.'
  block(c,invitation,88,bodyTop+bodyH+5,904,Math.max(44,1136-(bodyTop+bodyH+5)),31,s.ink,'center',body,750)
 }
 cornerNumber(c,index,s.highlight,['welcome','celebrate','closing'].includes(s.id)?s.color:'#fff7e6')
 text(c,'#GachetaSinPolvora',540,1170,30,s.ink,950)
 rect(c,0,1200,1080,150,'#ffffff');fit(c,alcaldia,120,1215,385,118);fit(c,escuela,575,1215,385,118);rect(c,539,1228,2,94,'#dce3df')
 const overflow=canvas.dataset.textOverflow==='true'
 const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('No se pudo generar la imagen')),'image/jpeg',.93))
 canvas.width=1;canvas.height=1
 return {file:new File([blob],'Gacheta-sin-polvora-'+String(index+1).padStart(2,'0')+'-'+names[index]+'.jpg',{type:'image/jpeg'}),overflow}
}
export function socialPiece(index:number){let result=cache.get(index);if(!result){result=createPiece(index).catch(error=>{cache.delete(index);throw error});cache.set(index,result)}return result}
export function downloadFile(file:Blob,name:string){const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),30000)}
// ZIP estándar sin dependencias. Los JPEG ya están comprimidos: método STORE.
function crc32(bytes:Uint8Array){let crc=0xffffffff;for(const byte of bytes){crc^=byte;for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}return (crc^0xffffffff)>>>0}
export async function zipPieces(files:File[]){
 const local:BlobPart[]=[],central:BlobPart[]=[];let offset=0,centralSize=0
 for(const file of files){
  const bytes=new Uint8Array(await file.arrayBuffer()),name=new TextEncoder().encode(file.name),crc=crc32(bytes)
  const header=new ArrayBuffer(30),v=new DataView(header);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint32(14,crc,true);v.setUint32(18,bytes.length,true);v.setUint32(22,bytes.length,true);v.setUint16(26,name.length,true)
  const entry=new ArrayBuffer(46),e=new DataView(entry);e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint32(16,crc,true);e.setUint32(20,bytes.length,true);e.setUint32(24,bytes.length,true);e.setUint16(28,name.length,true);e.setUint32(42,offset,true)
  local.push(header,name,bytes);central.push(entry,name);offset+=30+name.length+bytes.length;centralSize+=46+name.length
 }
 const end=new ArrayBuffer(22),v=new DataView(end);v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,centralSize,true);v.setUint32(16,offset,true)
 return new Blob([...local,...central,end],{type:'application/zip'})
}
