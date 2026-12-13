import { block, body, display, fit, image, rect, text } from '../polvora/canvasTools'
import { actions, asset, logos, motifs, publicStops, publicUrl, styles } from './content'
import qrcode from '../vendor/qrcode.mjs'
export { downloadFile, zipPieces } from '../polvora/socialPieces'
type C=CanvasRenderingContext2D
export type Piece={file:File;overflow:boolean}
const W=1080,H=1350,blue='#123f50',cream='#f8efd9',yellow='#f5c542',gray='#46525b'
function path(c:C,d:string,fill:string,width=0){const p=new Path2D(d);if(width){c.strokeStyle=fill;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke(p)}else{c.fillStyle=fill;c.fill(p)}}
function circle(c:C,x:number,y:number,r:number,color:string){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function road(c:C,d:string){path(c,d,'#a4b4bb',112);path(c,d,gray,96);c.save();c.setLineDash([20,20]);path(c,d,yellow,4);c.restore()}
function glyph(c:C,id:number,x:number,y:number,size:number,color:string){c.save();c.translate(x-size/2,y-size/2);c.scale(size/24,size/24);path(c,motifs[id],color,1.7);c.restore()}
function qr(c:C,x:number,y:number){const q=qrcode(0,'Q');q.addData(publicUrl,'Byte');q.make();const n=q.getModuleCount(),cell=Math.floor(260/(n+8)),off=Math.floor((280-cell*(n+8))/2)+4*cell;rect(c,x,y,280,280,'#fff');c.fillStyle=blue;for(let r=0;r<n;r++)for(let col=0;col<n;col++)if(q.isDark(r,col))c.fillRect(x+off+col*cell,y+off+r*cell,cell,cell)}
async function prepare(){await Promise.all([document.fonts.load('750 72px '+display),document.fonts.load('700 38px '+body)]);const [a,b]=await Promise.all(logos.map(image));const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const c=canvas.getContext('2d');if(!c)throw Error('Canvas no disponible');return {canvas,c,a,b}}
function footer(c:C,a:HTMLImageElement,b:HTMLImageElement,ink:string){text(c,'#ElCaminoEsDeTodos',540,1170,30,ink,940);rect(c,0,1200,W,150,'#fff');fit(c,a,120,1215,385,118);fit(c,b,575,1215,385,118)}
async function finish(canvas:HTMLCanvasElement,name:string,type:'image/png'|'image/jpeg'):Promise<Piece>{const overflow=canvas.dataset.textOverflow==='true';const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('No se pudo generar imagen')),type,.93));return {file:new File([blob],name,{type}),overflow}}
function lines(c:C,ids:number[],x:number,y:number,w:number,h:number,ink:string,accent:string,columns=false){if(!ids.length)return;if(columns){const cell=w/ids.length;ids.forEach((id,i)=>{const xx=x+i*cell;circle(c,xx+cell/2,y+44,35,accent);glyph(c,id,xx+cell/2,y+44,36,ink===cream?blue:cream);block(c,actions[id],xx+8,y+88,cell-16,h-88,37,ink,'center',body,750)});return}const rh=h/ids.length;ids.forEach((id,i)=>{const yy=y+i*rh;glyph(c,id,x+28,yy+rh/2,43,accent);block(c,actions[id],x+66,yy+2,w-72,rh-4,43,ink,'left',body,700)})}
export async function personalPiece(index:number,name:string,ids:number[]):Promise<Piece>{
 const {canvas,c,a,b}=await prepare(),[town,guide,cycle]=await Promise.all([image(asset('municipio')),image(asset('bienvenida')),image(asset('ciclistas'))])
 const title=(s:string,x:number,y:number,w:number,h:number,size:number,ink:string,align:CanvasTextAlign='center')=>block(c,s,x,y,w,h,size,ink,align,display,750)
 const sign=(x:number,y:number,w:number,h:number,ink:string,align:CanvasTextAlign='center')=>block(c,name.trim()||'Mi compromiso vial',x,y,w,h,48,ink,align,body,750)
 const headline='El camino también es de todos.'
 let fg=blue
 switch(index){
 case 0:
 rect(c,0,0,W,H,blue);fg=cream;road(c,'M-40 480Q440 610 1120 380');title(headline,65,55,950,200,100,cream);fit(c,guide,170,260,740,460);sign(80,730,920,90,yellow);lines(c,ids,90,835,900,285,cream,yellow);break
 case 1:
 rect(c,0,0,W,H,'#d5e0e5');road(c,'M-50 405H1130');road(c,'M540 280V620');fit(c,town,85,252,910,370);title(headline,70,38,940,200,99,blue);sign(70,655,940,100,blue);lines(c,ids,70,790,940,330,blue,'#497889',true);break
 case 2:
 rect(c,0,0,W,H,'#e9dfc6');rect(c,38,38,1004,1090,'#f8efd9',18);for(let i=0;i<12;i++){circle(c,38,95+i*88,9,'#123f50');circle(c,1042,95+i*88,9,'#123f50')}title(headline,95,75,890,165,85,blue);fit(c,guide,105,255,405,535);title('Mi ruta segura',550,275,440,125,72,blue,'left');sign(550,405,440,140,blue,'left');lines(c,ids,540,575,450,470,blue,'#a57b1a');break
 case 3:
 rect(c,0,0,W,H,yellow);path(c,'M540 65L1010 535L540 1005L70 535Z',blue);title('El camino',95,100,890,135,111,blue);fit(c,guide,270,255,540,430);title('también es de todos.',200,675,680,135,69,cream);sign(110,825,860,92,blue);lines(c,ids,70,925,940,213,blue,blue,true);break
 case 4:
 rect(c,0,0,W,H,'#172a39');fg=cream;for(let i=0;i<18;i++)circle(c,70+(i*137)%940,90+(i*97)%570,3,'#f5c542');road(c,'M-40 710Q500 420 1120 710');title(headline,70,60,940,190,94,cream);fit(c,cycle,170,270,740,440);sign(70,735,940,90,yellow);lines(c,ids,90,840,900,290,cream,yellow);break
 case 5:
 rect(c,0,0,W,H,cream);rect(c,0,330,W,390,gray);for(let i=0;i<9;i++)rect(c,i*126,345,75,360,'#e8e7de');title(headline,60,55,960,235,100,blue);fit(c,guide,280,285,520,460);sign(70,755,940,85,blue);lines(c,ids,75,850,930,280,blue,'#346579',true);break
 case 6:
 rect(c,0,0,W,H,'#cbdcdf');circle(c,850,365,190,yellow);path(c,'M0 480L320 240L580 480L840 250L1080 475V1200H0Z','#789a9e');path(c,'M0 750L1080 570V1200H0Z',blue);fg=cream;title(headline,70,40,940,200,96,blue);fit(c,town,35,260,1010,460);sign(70,735,940,100,cream);lines(c,ids,90,850,900,275,cream,yellow);break
 case 7:
 rect(c,0,0,W,H,gray);fg=cream;rect(c,65,60,950,510,'#bacfd5',110);fit(c,town,115,105,850,420);rect(c,470,570,140,30,yellow,12);title(headline,70,610,940,160,86,cream);sign(75,780,930,86,yellow);lines(c,ids,80,875,920,255,cream,yellow);break
 case 8:
 rect(c,0,0,W,H,'#d5e0e5');road(c,'M100 1030V380Q100 280 200 280H850Q950 280 950 380V1030');title(headline,80,40,920,195,94,blue);fit(c,guide,245,325,590,435);sign(170,775,740,95,blue);lines(c,ids,175,875,730,250,blue,'#376779');break
 default:
 rect(c,0,0,W,H,blue);fg=cream;rect(c,55,55,970,240,yellow,16);title(headline,90,75,900,200,96,blue);fit(c,town,55,315,970,405);sign(70,735,940,92,yellow);lines(c,ids,75,845,930,285,cream,yellow,true)
 }
 footer(c,a,b,fg);return finish(canvas,'Ruta-'+styles[index].toLowerCase()+'.png','image/png')
}
const cache=new Map<number,Promise<Piece>>()
export function socialPiece(index:number){let p=cache.get(index);if(!p){p=renderSocial(index).catch(e=>{cache.delete(index);throw e});cache.set(index,p)}return p}
async function renderSocial(index:number):Promise<Piece>{
 const s=publicStops[index],last=s.id==='destino',{canvas,c,a,b}=await prepare(),img=await image(asset(s.art))
 rect(c,0,0,W,H,s.bg)
 road(c,'M-60 420Q540 630 1140 330');circle(c,540,325,215,s.color+'26')
 fit(c,img,110,65,860,420)
 block(c,s.title,60,510,960,130,86,s.ink,'center',display,750);block(c,s.accent,60,640,960,120,76,s.color,'center',display,750)
 block(c,s.body,80,775,920,last?115:155,40,s.ink,'center',body,700)
 if(last){qr(c,740,890);block(c,'Crea tu tarjeta',70,900,640,105,65,s.color,'left',display,750);block(c,'Escanea el QR y vive el recorrido.',70,1005,640,135,40,s.ink,'left',body,700)}
 else s.tips.forEach((t,i)=>{glyph(c,i,95,965+i*85+35,40,s.color);block(c,t,145,965+i*85,850,80,36,s.ink,'left',body,700)})
 path(c,'M890 0H1080V190Z',s.color);text(c,String(index+1).padStart(2,'0')+' / '+String(publicStops.length).padStart(2,'0'),1015,30,26,s.bg,104)
 footer(c,a,b,s.ink);return finish(canvas,'Ruta-'+String(index+1).padStart(2,'0')+'-'+s.id+'.jpg','image/jpeg')
}
