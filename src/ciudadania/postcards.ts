import { block, body, display, fit, image, rect, star, text } from '../polvora/canvasTools'
import { actions, asset, logos, motifs, publicStops, publicUrl, styles } from './content'
import qrcode from '../vendor/qrcode.mjs'
export { downloadFile, zipPieces } from '../polvora/socialPieces'
const W=1080,H=1350,cream='#f8efd9',olive='#344630',terra='#994a32',gold='#e4ba69'
type C=CanvasRenderingContext2D
export type Piece={file:File;overflow:boolean}
function path(c:C,d:string,color:string,width=0){const p=new Path2D(d);if(width){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke(p)}else{c.fillStyle=color;c.fill(p)}}
function circle(c:C,x:number,y:number,r:number,color:string){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function leaf(c:C,x:number,y:number,scale:number,color:string){c.save();c.translate(x,y);c.scale(scale,scale);path(c,'M0 0Q-55-50 20-115Q70-45 0 0Z',color);path(c,'M-8 16L25-87',cream,2);c.restore()}
function glyph(c:C,id:number,x:number,y:number,size:number,color:string){c.save();c.translate(x-size/2,y-size/2);c.scale(size/24,size/24);path(c,motifs[id],color,1.6);c.restore()}
function hills(c:C,y:number,a:string,b:string){path(c,'M0 '+(y+145)+'L245 '+(y-5)+'L435 '+(y+105)+'L695 '+(y-65)+'L1080 '+(y+155)+'V1200H0Z',a);path(c,'M0 '+(y+175)+'Q270 '+(y+35)+' 540 '+(y+175)+'T1080 '+(y+155)+'V1200H0Z',b)}
function paper(c:C,img:HTMLImageElement,x:number,y:number,w:number,h:number,angle=0){c.save();c.translate(x+w/2,y+h/2);c.rotate(angle);rect(c,-w/2-12,-h/2-12,w+24,h+24,cream,4);rect(c,-w/2,-h/2,w,h,'#d6ddba');fit(c,img,-w/2,-h/2,w,h);rect(c,-62,-h/2-23,124,28,'#b6c9bfcc',2);c.restore()}
function qr(c:C,x:number,y:number){const code=qrcode(0,'Q');code.addData(publicUrl,'Byte');code.make();const n=code.getModuleCount(),cell=Math.floor(256/(n+8)),size=cell*(n+8);rect(c,x,y,280,280,'#fff');const dx=x+Math.floor((280-size)/2),dy=y+Math.floor((280-size)/2);c.fillStyle='#263a29';for(let r=0;r<n;r++)for(let col=0;col<n;col++)if(code.isDark(r,col))c.fillRect(dx+(col+4)*cell,dy+(r+4)*cell,cell,cell)}
async function prepare(){await Promise.all([document.fonts.load('750 72px '+display),document.fonts.load('700 38px '+body)]);const [a,b]=await Promise.all(logos.map(image));const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const c=canvas.getContext('2d');if(!c)throw Error('Canvas no disponible');return {canvas,c,a,b}}
function footer(c:C,a:HTMLImageElement,b:HTMLImageElement,ink:string){text(c,'#GachetaEmpiezaPorTi',540,1169,30,ink,960);rect(c,0,1200,W,150,'#fff');fit(c,a,120,1215,385,118);fit(c,b,575,1215,385,118)}
async function finish(canvas:HTMLCanvasElement,name:string,type:'image/png'|'image/jpeg'):Promise<Piece>{const overflow=canvas.dataset.textOverflow==='true';const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('No se pudo generar imagen')),type,.93));return {file:new File([blob],name,{type}),overflow}}
function lines(c:C,ids:number[],x:number,y:number,w:number,h:number,ink:string,accent:string,mode:'row'|'column'|'seal'='row'){if(!ids.length)return;if(mode==='column'||mode==='seal'){const gap=18,cell=(w-gap*(ids.length-1))/ids.length;ids.forEach((id,i)=>{const xx=x+i*(cell+gap),cx=xx+cell/2;if(mode==='seal'){circle(c,cx,y+48,40,accent+'28');circle(c,cx,y+48,33,accent+'20')}else{rect(c,xx,y+6,cell,h-12,'#fff4df',3);rect(c,cx-35,y-3,70,16,'#a4b6a8bb',2)}glyph(c,id,cx,y+48,42,accent);block(c,actions[id],xx+9,y+92,cell-18,h-100,36,ink,'center',body,700)});return}
 const rh=Math.min(125,h/ids.length),top=y+(h-rh*ids.length)/2;ids.forEach((id,i)=>{const yy=top+i*rh;glyph(c,id,x+28,yy+rh/2,44,accent);block(c,actions[id],x+66,yy+2,w-72,rh-4,39,ink,'left',body,700)})}
export async function personalPiece(index:number,name:string,ids:number[]):Promise<Piece>{
 const {canvas,c,a,b}=await prepare(),[town,guide]=await Promise.all([image(asset('municipio')),image(asset('bienvenida'))])
 const design=styles[index],signature=name.trim()||'Un compromiso ciudadano'
 const title=(s:string,x:number,y:number,w:number,h:number,size:number,ink:string,align:CanvasTextAlign='center')=>block(c,s,x,y,w,h,size,ink,align,display,750)
 const sign=(x:number,y:number,w:number,h:number,ink:string,align:CanvasTextAlign='center')=>block(c,signature,x,y,w,h,47,ink,align,body,750)
 let fg=olive;
 switch(index){
 case 0: // Postal: foto panorámica, papeles y firma.
  rect(c,0,0,W,H,'#e6d6b7');paper(c,town,75,72,930,485,-.025);title('Gachetá empieza por ti',68,588,944,126,84,olive);sign(75,713,930,80,terra);lines(c,ids,70,825,940,302,olive,terra,'column');break
 case 1: // Cartografía: camino, hitos y mapa.
  rect(c,0,0,W,H,'#dce5c9');for(let i=0;i<9;i++)path(c,'M-30 '+(90+i*115)+'Q280 '+(15+i*115)+' 540 '+(120+i*115)+'T1110 '+(90+i*115),'#80935955',2);path(c,'M70 1080C310 1050 72 550 510 465S750 90 1010 110','#a76542',7);title('Gachetá empieza por ti',60,58,960,165,95,olive);fit(c,town,63,250,950,450);sign(85,710,910,92,terra);lines(c,ids,160,820,820,305,olive,terra);break
 case 2: // Herbario: lámina botánica.
  rect(c,0,0,W,H,'#f4ecd5');for(let i=0;i<4;i++){leaf(c,65+i*320,355+i%2*110,.9,'#819453');leaf(c,45+i*320,1110-i%2*75,.65,'#6d8a52')}title('Cultivar comunidad',110,60,860,145,89,olive);title('Gachetá empieza por ti',110,210,860,80,54,terra);fit(c,guide,220,300,640,440);sign(90,745,900,90,olive);lines(c,ids,90,850,900,270,olive,terra,'seal');break
 case 3: // Grabado: cartel de alto contraste.
  fg=cream;rect(c,0,0,W,H,olive);for(let i=0;i<12;i++)path(c,'M0 '+(740+i*37)+'L1080 '+(470+i*37), '#ffffff15',2);title('GACHETÁ',62,48,960,165,156,cream);title('EMPIEZA POR TI.',62,215,960,126,111,gold);fit(c,town,42,345,996,400);sign(80,750,920,85,cream);lines(c,ids,80,846,920,290,cream,gold);break
 case 4: // Bitácora: composición asimétrica de libreta.
  rect(c,0,0,W,H,'#ebd8b7');for(let i=0;i<13;i++){circle(c,36,58+i*85,11,'#a78054');path(c,'M11 '+(58+i*85)+'H60','#674c39',5)}paper(c,guide,72,100,437,660,-.04);title('Gachetá empieza por ti',545,92,470,250,77,olive,'left');sign(545,360,470,135,terra,'left');lines(c,ids,540,520,480,520,olive,terra);path(c,'M96 1060Q370 1025 975 1080','#986c46',3);break
 case 5: // Horizonte: montañas en capas y retrato al centro.
  rect(c,0,0,W,H,'#e9bf79');circle(c,540,310,218,'#f8e0a6');hills(c,510,'#8fa06a','#536b40');fit(c,town,50,250,980,460);title('Gachetá empieza por ti',70,46,940,185,95,olive);sign(80,725,920,100,cream);lines(c,ids,90,840,900,285,cream,gold);fg=cream;break
 case 6: // Mosaico: recortes independientes.
  rect(c,0,0,W,H,'#c7d1a1');rect(c,35,40,485,430,'#f5ead0',6);rect(c,538,40,505,430,'#a9bc83',6);fit(c,guide,54,55,448,400);fit(c,town,545,70,488,370);title('Gachetá empieza por ti',65,495,950,175,95,olive);sign(65,678,950,110,terra);lines(c,ids,55,820,970,305,olive,terra,'column');break
 case 7: // Sello: emblema central y acciones en rosetas.
  rect(c,0,0,W,H,'#b65e40');fg=cream;circle(c,540,461,275,'#f5e6c7');c.save();c.strokeStyle='#f8efd9';c.lineWidth=4;c.setLineDash([5,10]);c.beginPath();c.arc(540,461,295,0,Math.PI*2);c.stroke();c.restore();fit(c,town,270,275,540,360);title('Gachetá empieza por ti',85,42,910,130,78,cream);sign(80,780,920,88,cream);lines(c,ids,70,890,940,235,cream,gold,'seal');break
 case 8: // Amanecer: diagonal editorial y sol.
  rect(c,0,0,W,H,'#f0e5c7');circle(c,828,300,245,'#e5b666');path(c,'M0 540L1080 330V1200H0Z','#465c39');fit(c,guide,560,130,470,570);title('Gachetá empieza por ti',55,70,530,385,97,olive,'left');sign(60,600,940,112,cream);lines(c,ids,75,748,930,360,cream,gold);fg=cream;break
 default: // Raíces: ramas y composición vertical.
  rect(c,0,0,W,H,'#e1e6c8');for(let i=0;i<5;i++){leaf(c,85+i*215,1130,.64,'#9baa6c');leaf(c,100+i*215,160,.44,'#ac7954')}title('Gachetá empieza por ti',66,62,948,160,91,olive);fit(c,town,70,245,940,450);sign(90,704,900,100,terra);lines(c,ids,90,826,900,290,olive,terra,'seal')
 }
 for(const [x,y] of [[43,575],[1034,733]])star(c,x,y,12,fg===cream?gold:terra)
 footer(c,a,b,fg)
 return finish(canvas,'Gacheta-'+design.toLowerCase()+'.png','image/png')
}
const publicCache=new Map<number,Promise<Piece>>()
export function socialPiece(index:number){let p=publicCache.get(index);if(!p){p=renderSocial(index).catch(e=>{publicCache.delete(index);throw e});publicCache.set(index,p)}return p}
async function renderSocial(index:number):Promise<Piece>{
 const s=publicStops[index],last=s.id==='postal',street=s.id==='calles'
 const {canvas,c,a,b}=await prepare(),img=await image(asset(s.art))
 rect(c,0,0,W,H,s.bg);circle(c,540,290,245,s.color+'32');path(c,'M0 410Q260 320 540 420T1080 400V610H0Z',s.color+'18')
 fit(c,img,120,60,840,last?340:460)
 for(const [x,y] of [[120,180],[950,310],[170,420]])star(c,x,y,17,s.color)
 const top=last?405:530
 block(c,s.title,62,top,956,130,82,s.ink,'center',display,750)
 block(c,s.accent,62,top+130,956,120,78,s.color,'center',display,750)
 block(c,s.body,86,top+250,908,last?136:170,40,s.ink,'center',body,700)
 if(last){qr(c,748,845);block(c,'Crea tu postal',76,835,630,120,62,s.color,'left',display,750);block(c,'Escanea el QR y vive el recorrido.',76,955,630,145,42,s.ink,'left',body,700)}
 else if(street){const labels=['Blanco: aprovechables','Verde: orgánicos aprovechables','Negro: no aprovechables'];labels.forEach((t,i)=>{const x=56+i*326;rect(c,x,970,306,150,['#fff','#426d40','#292929'][i],8);block(c,t,x+12,980,282,130,32,i===0?'#334630':'#fff','center',body,750)})}
 else if(s.tips.length){s.tips.forEach((t,i)=>{const y=960+i*85;glyph(c,i===0?0:5,96,y+35,38,s.color);block(c,t,140,y,850,80,37,s.ink,'left',body,700)})}
 else block(c,'Un recorrido de cultura ciudadana.',85,985,910,126,48,s.color,'center',display,750)
 path(c,'M890 0H1080V190Z',s.color);text(c,String(index+1).padStart(2,'0')+' / '+String(publicStops.length).padStart(2,'0'),1015,30,26,s.bg,104)
 footer(c,a,b,s.ink)
 return finish(canvas,'Gacheta-'+String(index+1).padStart(2,'0')+'-'+s.id+'.jpg','image/jpeg')
}
