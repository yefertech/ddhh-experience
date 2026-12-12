import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Download, Share2, Shuffle } from 'lucide-react'
import { imagePath, logos } from './Artwork'
import { commitments } from './content'
import { readLocal, writeLocal } from '../experience/localPreferences'

export const designs=[
 {id:'farol',name:'Farol',bg:'#182b40',ink:'#fff4df',accent:'#ffd37a',image:'farol'},
 {id:'postal',name:'Postal',bg:'#f6e8d0',ink:'#57332d',accent:'#ad543a',image:'familia'},
 {id:'mosaico',name:'Mosaico',bg:'#244d40',ink:'#fff4df',accent:'#ffd37a',image:'celebracion'},
 {id:'manifiesto',name:'Manifiesto',bg:'#a13e34',ink:'#fff4df',accent:'#ffd37a',image:'prevencion'},
 {id:'recuerdos',name:'Recuerdos',bg:'#e3d8ed',ink:'#49385b',accent:'#74558d',image:'familia'},
 {id:'refugio',name:'Refugio',bg:'#d4e7d1',ink:'#214b3d',accent:'#376c56',image:'animales'},
 {id:'boleto',name:'Boleto',bg:'#f3dfb4',ink:'#493929',accent:'#a13e34',image:'compromiso'},
 {id:'verbena',name:'Verbena',bg:'#243b56',ink:'#fff4df',accent:'#ffd37a',image:'celebracion'},
 {id:'luz',name:'Luces',bg:'#efd4b8',ink:'#57332d',accent:'#b36b38',image:'infancia'},
 {id:'cuidado',name:'Cuidado',bg:'#e2e9e5',ink:'#214b3d',accent:'#376c56',image:'emergencia'},
] as const
type Design=typeof designs[number]
const W=1080,H=1350
const display="'Space Grotesk Variable', sans-serif",body="'Manrope Variable', sans-serif"
const cache=new Map<string,Promise<HTMLImageElement>>()
function image(src:string){let p=cache.get(src);if(!p){p=new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>{cache.delete(src);reject(Error('No se pudo cargar '+src))};i.src=src});cache.set(src,p)}return p}
function fit(c:CanvasRenderingContext2D,i:HTMLImageElement,x:number,y:number,w:number,h:number){const s=Math.min(w/i.naturalWidth,h/i.naturalHeight);c.drawImage(i,x+(w-i.naturalWidth*s)/2,y+(h-i.naturalHeight*s)/2,i.naturalWidth*s,i.naturalHeight*s)}
function text(c:CanvasRenderingContext2D,value:string,x:number,y:number,size:number,color:string,width:number,align:CanvasTextAlign='center',family=body){c.fillStyle=color;c.font='750 '+size+'px '+family;c.textAlign=align;c.textBaseline='middle';c.fillText(value,x,y,width)}
function rect(c:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,color:string,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function star(c:CanvasRenderingContext2D,x:number,y:number,r:number,color:string){c.fillStyle=color;c.beginPath();for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,rr=i%2?r*.24:r;const xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr;if(i===0)c.moveTo(xx,yy);else c.lineTo(xx,yy)}c.closePath();c.fill()}
// Cada composición tiene zonas propias, no un panel común recoloreado.
// El texto se ajusta en tamaño y líneas, sin cortar compromisos ni nombres.
function block(c:CanvasRenderingContext2D,value:string,x:number,y:number,w:number,h:number,size:number,color:string,align:CanvasTextAlign='left',family=body,weight=700){
 let rows:string[]=[];let lineHeight=0
 for(let s=size;s>=16;s-=1){
  c.font=weight+' '+s+'px '+family
  rows=[];let line=''
  for(const word of value.split(/\s+/)){
   const candidate=line?line+' '+word:word
   if(c.measureText(candidate).width>w&&line){rows.push(line);line=word}else line=candidate
   if(c.measureText(line).width>w){let chunk='';for(const ch of Array.from(line)){if(chunk&&c.measureText(chunk+ch).width>w){rows.push(chunk);chunk=ch}else chunk+=ch}line=chunk}
  }
  if(line)rows.push(line);lineHeight=s*1.2
  if(rows.length*lineHeight<=h)break
 }
 c.fillStyle=color;c.textAlign=align;c.textBaseline='middle'
 rows.forEach((row,i)=>c.fillText(row,x,y+(i+.5)*lineHeight,w))
}
type Zone=[number,number,number,number]
function path(c:CanvasRenderingContext2D,d:string,color:string,stroke?:number){const p=new Path2D(d);if(stroke){c.strokeStyle=color;c.lineWidth=stroke;c.lineCap='round';c.lineJoin='round';c.stroke(p)}else{c.fillStyle=color;c.fill(p)}}
function disc(c:CanvasRenderingContext2D,x:number,y:number,r:number,color:string){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function garland(c:CanvasRenderingContext2D,x:number,y:number,w:number,color:string,style:'lights'|'flags'='lights'){
 c.save();c.translate(x,y);c.scale(w/1000,1);path(c,'M0 0Q500 180 1000 0',color,3)
 for(let i=0;i<9;i++){const px=50+i*112,py=90*(1-((px-500)/500)**2);if(style==='lights'){path(c,'M'+px+' '+py+'v18',color,3);disc(c,px,py+27,22,color+'27');disc(c,px,py+27,10,color)}else{path(c,'M'+(px-35)+' '+py+'h70l-35 69Z',i%3===0?'#d56550':i%3===1?'#7da899':color)}}
 c.restore()
}
function lantern(c:CanvasRenderingContext2D,x:number,y:number,s:number,color:string){
 c.save();c.translate(x,y);c.scale(s,s);path(c,'M-26 -40V-52Q0-76 26-52V-40',color,3);path(c,'M-36-40H36L28 35H-28Z',color,3);path(c,'M-42-40H42M-32 35H32',color,5);star(c,0,-1,20,color);c.restore()
}
function paperStar(c:CanvasRenderingContext2D,x:number,y:number,r:number,color:string){c.save();c.translate(x,y);c.rotate(.18);star(c,0,0,r,color);path(c,'M0 '+(-r)+'V'+r+'M'+(-r)+' 0H'+r,'#fff7e655',1.4);c.restore()}
function picture(c:CanvasRenderingContext2D,art:HTMLImageElement,x:number,y:number,w:number,h:number,angle:number,bg:string){
 c.save();c.translate(x+w/2,y+h/2);c.rotate(angle);rect(c,-w/2+9,-h/2+12,w,h,'#151b2533',6);rect(c,-w/2,-h/2,w,h,'#fff7e6',5);rect(c,-w/2+16,-h/2+16,w-32,h-64,bg,3);fit(c,art,-w/2+18,-h/2+18,w-36,h-68);rect(c,-65,-h/2-15,130,36,'#a6c5cacc',2);c.restore()
}
function actions(c:CanvasRenderingContext2D,selected:number[],zone:Zone,ink:string,accent:string,mode:'list'|'tickets'|'ribbon'|'number'='list'){
 const [x,y,w,h]=zone,gap=12,row=(h-gap*(selected.length-1))/Math.max(1,selected.length)
 selected.forEach((n,i)=>{
  const yy=y+i*(row+gap)
  if(mode==='tickets')rect(c,x,yy,w,row,'#fff7e6',12)
  if(mode==='ribbon'){rect(c,x,yy,w,row,accent+'19',5);rect(c,x,yy,7,row,accent,3)}
  if(mode==='number'){text(c,String(i+1).padStart(2,'0'),x+25,yy+row/2,28,accent,48,'center',display)}
  else{disc(c,x+26,yy+row/2,18,accent);path(c,'M'+(x+17)+' '+(yy+row/2)+'l7 7 13-16','#fff7e6',3.5)}
  block(c,commitments[n],x+58,yy+6,w-72,row-12,34,ink)
 })
}
async function render(canvas:HTMLCanvasElement,d:Design,name:string,selected:number[]){
 await Promise.all([document.fonts.load('750 64px '+display),document.fonts.load('650 36px '+body)])
 const [art,alcaldia,escuela]=await Promise.all([image(imagePath(d.image)),...logos.map(image)])
 canvas.width=W;canvas.height=H
 const context=canvas.getContext('2d');if(!context)throw Error('Canvas no disponible')
 const c:CanvasRenderingContext2D=context
 const cream='#fff7e6',brown='#57332d',gold='#ffd37a',green='#244d40'
 const person=name.trim()||'Mi compromiso'
 const headline='Celebra sin pólvora'
 rect(c,0,0,W,H,d.bg)
 function title(value:string,x:number,y:number,w:number,h:number,size:number,color:string=d.ink,align:CanvasTextAlign='left'){block(c,value,x,y,w,h,size,color,align,display,750)}
 function sign(x:number,y:number,w:number,h:number,color:string,align:CanvasTextAlign='left'){block(c,person,x,y,w,h,48,color,align,display,750)}
 function label(value:string,x:number,y:number,w:number,color:string,align:CanvasTextAlign='left'){block(c,value,x,y,w,44,27,color,align,body,750)}
 function hashtag(x:number,y:number,color:string,align:CanvasTextAlign='center',width=970){text(c,'#GachetaSinPolvora',x,y,28,color,width,align)}
 switch(d.id){
 case 'farol':{
  // Noche de faroles: figura a la derecha; texto y acciones a la izquierda.
  const glow=c.createRadialGradient(804,480,20,804,480,500);glow.addColorStop(0,'#a36c3c');glow.addColorStop(1,'#182b40');c.fillStyle=glow;c.fillRect(0,0,W,1200)
  garland(c,0,24,1080,gold);label('GACHETÁ · DICIEMBRE',60,155,900,cream)
  title('Que brillen los recuerdos.',60,215,580,230,80,cream);title('No la pólvora.',60,440,530,110,61,gold)
  fit(c,art,555,230,490,680);lantern(c,910,190,.95,gold);paperStar(c,575,160,28,gold)
  sign(60,595,510,105,cream);actions(c,selected,[52,720,540,380],cream,'#a67635','ribbon');hashtag(540,1160,gold)
  break}
 case 'postal':{
  // Postal de diciembre: recuerdo impreso arriba a la izquierda, firma a la derecha.
  rect(c,28,28,1024,1145,cream,10);c.strokeStyle='#b86b51';c.lineWidth=3;c.setLineDash([13,8]);c.strokeRect(49,49,982,1102);c.setLineDash([])
  picture(c,art,77,100,550,570,-.065,'#244d40');paperStar(c,650,105,34,'#ad543a');lantern(c,920,147,.85,'#ad543a')
  label('DESDE GACHETÁ',665,198,300,brown);title('Un recuerdo sin pólvora',665,248,315,230,61,brown);sign(665,485,315,125,brown)
  path(c,'M95 707H985','#c5a68b',2);label('Mi compromiso para estas fiestas',95,730,890,brown)
  actions(c,selected,[95,785,890,305],brown,'#ad543a','number');hashtag(540,1137,brown)
  break}
 case 'mosaico':{
  // Tres papeles festivos, figura grande al lado izquierdo y acciones en sellos verticales.
  for(let i=0;i<6;i++){const x=30+(i%3)*340,y=22+Math.floor(i/3)*575;rect(c,x,y,320,550,['#315c4d','#477465','#1d4035'][i%3],23)}
  garland(c,40,10,1000,gold,'flags');title('Fiestas que cuidan',55,145,970,130,88,cream,'center')
  fit(c,art,35,300,580,720);paperStar(c,122,300,40,gold);paperStar(c,570,997,40,gold)
  label('CELEBRA SIN PÓLVORA',620,300,408,gold);sign(620,352,405,100,cream)
  actions(c,selected,[600,475,425,550],brown,'#34705b','tickets');hashtag(540,1145,gold)
  break}
 case 'manifiesto':{
  // Póster tipográfico, compromisos al centro, ilustración como sello inferior.
  rect(c,30,30,1020,1140,'#a13e34',8);c.strokeStyle=gold;c.lineWidth=4;c.strokeRect(51,51,978,1098)
  title('SIN',75,70,950,165,155,cream);title('PÓLVORA.',75,230,950,160,145,gold)
  label('GACHETÁ CELEBRA LA VIDA',85,420,920,cream);path(c,'M85 477H995',gold,4)
  sign(85,510,910,90,cream);actions(c,selected,[70,616,925,300],cream,'#704039','number')
  fit(c,art,740,930,280,245);title('La alegría no necesita explosiones.',85,955,630,140,44,cream);hashtag(85,1138,gold,'left',640)
  break}
 case 'recuerdos':{
  // Álbum: imagen en el centro, acciones impresas en tres tiras diagonales abajo.
  const lavender='#e3d8ed';rect(c,0,0,W,1200,lavender)
  for(let i=0;i<5;i++)path(c,'M0 '+(90+i*17)+'Q540 '+(250+i*17)+' 1080 '+(90+i*17),'#74558d40',2)
  title('Lo que vale la pena recordar',60,60,960,155,68,'#49385b','center')
  picture(c,art,190,240,700,505,.045,'#57332d')
  paperStar(c,116,355,46,'#74558d');paperStar(c,961,578,35,'#74558d')
  sign(65,770,950,65,'#49385b','center')
  actions(c,selected,[95,850,890,245],'#49385b','#74558d','ribbon');hashtag(540,1152,'#49385b')
  break}
 case 'refugio':{
  // Ilustración en el refugio inferior; compromisos se leen antes que la imagen.
  rect(c,40,40,1000,1125,'#edf5e6',40)
  title('Un lugar seguro para todos',90,70,900,155,70,green,'center')
  sign(90,242,900,65,green,'center')
  actions(c,selected,[90,330,900,305],green,'#37735b','list')
  path(c,'M148 1090V835L540 636L932 835V1090Z','#bcd5c7');path(c,'M120 842L540 615L960 842','#37735b',7)
  path(c,'M200 735V664H264V701','#37735b',5)
  fit(c,art,235,665,610,430);hashtag(540,1133,green)
  break}
 case 'boleto':{
  // Entrada a una fiesta sin pólvora: talón lateral y perforación.
  rect(c,40,50,1000,1100,cream,55);rect(c,40,50,260,1100,'#a13e34',40)
  for(let y=85;y<1140;y+=45)disc(c,300,y,9,d.bg)
  c.save();c.translate(167,610);c.rotate(-Math.PI/2);title('ENTRADA A LA ALEGRÍA',0,-55,980,110,67,cream,'center');c.restore()
  paperStar(c,170,130,48,gold);paperStar(c,170,1060,48,gold)
  label('GACHETÁ · DICIEMBRE',340,95,660,brown);title('Celebra sin pólvora',340,150,650,150,68,brown)
  fit(c,art,400,310,550,370);path(c,'M340 700H990','#bd9566',2)
  sign(340,720,650,83,brown);actions(c,selected,[330,820,670,260],brown,'#a13e34','number');hashtag(665,1120,brown,'center',650)
  break}
 case 'verbena':{
  // Verbena: tres bandas de papel picado, imagen panorámica al pie.
  garland(c,0,12,1080,gold,'flags');garland(c,0,100,1080,'#b2cdbb','flags')
  title('Que suene la alegría',55,230,970,140,82,cream,'center')
  label('SIN PÓLVORA',60,380,960,gold,'center');sign(60,428,960,65,cream,'center')
  actions(c,selected,[70,512,940,260],cream,'#a67635','ribbon')
  path(c,'M0 1005Q270 855 540 1005T1080 1005V1200H0Z','#355a67')
  fit(c,art,95,775,890,375);paperStar(c,105,820,30,gold);paperStar(c,980,850,31,gold);hashtag(540,1160,gold)
  break}
 case 'luz':{
  // Cada compromiso ilumina: arcos y faroles, texto lateral junto a la infancia.
  rect(c,35,35,1010,1135,'#f9e6cb',32)
  for(let i=0;i<4;i++)path(c,'M'+(70+i*34)+' 1110V'+(530-i*24)+'Q540 '+(-90+i*15)+' '+(1010-i*34)+' '+(530-i*24)+'V1110','#b36b3855',3)
  lantern(c,120,170,.8,'#b36b38');lantern(c,930,190,.8,'#b36b38')
  title('Ilumina, no arriesgues',100,80,880,145,71,brown,'center')
  fit(c,art,35,280,575,700);label('CELEBRA SIN PÓLVORA',620,305,390,brown);sign(615,360,395,100,brown)
  actions(c,selected,[590,490,410,530],brown,'#b36b38','number');hashtag(540,1120,brown)
  break}
 case 'cuidado':{
  // Pacto de cuidado: papel cosido, pictogramas y composición en dos niveles.
  rect(c,40,40,1000,1120,'#f7fbf3',22);c.strokeStyle='#376c56';c.lineWidth=3;c.setLineDash([10,12]);c.strokeRect(60,60,960,1080);c.setLineDash([])
  title('Cuidarnos es celebrar',90,95,900,135,74,green)
  path(c,'M85 250H995','#bcd5c7',3)
  fit(c,art,680,280,350,500);label('MI PACTO SIN PÓLVORA',90,292,575,green);sign(90,350,575,105,green)
  actions(c,selected,[80,490,590,410],green,'#376c56','tickets')
  path(c,'M85 940Q540 865 995 940','#376c56',3);lantern(c,155,1030,.8,'#376c56');paperStar(c,930,1020,40,'#376c56')
  title('La vida es la mejor celebración.',245,963,590,120,42,green,'center');hashtag(540,1120,green)
  break}
 default: title(headline,50,50,980,150,80)
 }
 // Franja institucional común, independiente de la composición editorial.
 rect(c,0,1200,W,150,'#ffffff')
 fit(c,alcaldia,120,1215,385,118);fit(c,escuela,575,1215,385,118)
 rect(c,539,1228,2,94,'#dce3df')
}
function png(canvas:HTMLCanvasElement){return new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('No se pudo exportar')),'image/png'))}
export function CardGallery({name,selected,onNotice}:{name:string;selected:number[];onNotice:(s:string)=>void}){
 const [index,setIndex]=useState(()=>Math.max(0,designs.findIndex(d=>d.id===readLocal('narrux:polvora:card-style:v2')))),[rendered,setRendered]=useState(''),[busy,setBusy]=useState(false),[open,setOpen]=useState(false)
 const [thumbs,setThumbs]=useState<Record<string,string>>({})
 const canvas=useRef<HTMLCanvasElement>(null),swipe=useRef<number|null>(null)
 const d=designs[index],ready=rendered===d.id
 useEffect(()=>writeLocal('narrux:polvora:card-style:v2',d.id),[d.id])
 useEffect(()=>{let cancelled=false;setRendered('');const target=canvas.current;if(!target)return;const staging=document.createElement('canvas');render(staging,d,name,selected).then(()=>{if(cancelled)return;target.width=W;target.height=H;target.getContext('2d')?.drawImage(staging,0,0);setRendered(d.id)}).catch(()=>{if(!cancelled)onNotice('No se pudo preparar la tarjeta. Intenta cambiar el diseño.')});return()=>{cancelled=true}},[d,name,selected,onNotice])
 useEffect(()=>{if(!open)return;let cancelled=false;async function prepare(){for(const variant of designs){if(cancelled)return;try{const temp=document.createElement('canvas');await render(temp,variant,name,selected);if(cancelled)return;const mini=document.createElement('canvas');mini.width=216;mini.height=270;mini.getContext('2d')?.drawImage(temp,0,0,216,270);const src=mini.toDataURL('image/jpeg',.78);setThumbs(old=>({...old,[variant.id]:src}))}catch{/* La selección sigue disponible. */}}}void prepare();return()=>{cancelled=true}},[open,name,selected])
 function selectDesign(next:number){if(next===index)return;setRendered('');setIndex(next)}
 function change(delta:number){selectDesign((index+delta+designs.length)%designs.length)}
 async function output(share:boolean){if(!canvas.current||!ready||busy)return;setBusy(true);try{const b=await png(canvas.current);const file=new File([b],d.id==='farol'?'Gacheta-sin-polvora.png':'Gacheta-sin-polvora-'+d.id+'.png',{type:'image/png'});const message=[name.trim()?name.trim()+' se compromete a celebrar sin pólvora.':'Me comprometo a celebrar sin pólvora.',...selected.map(i=>'✓ '+commitments[i]),'#GachetaSinPolvora'].join('\n');if(share&&navigator.canShare?.({files:[file]})&&navigator.share){await navigator.share({files:[file],text:message,title:'Celebra sin pólvora'});onNotice('Tarjeta compartida.')}else{const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);if(share){try{await navigator.clipboard.writeText(message);onNotice('Tarjeta descargada y mensaje copiado.')}catch{onNotice('Tarjeta descargada para compartir.')}}else onNotice('Descarga iniciada.')}}catch(e){if(!(e instanceof DOMException&&e.name==='AbortError'))onNotice('No se pudo completar la acción. Intenta de nuevo.')}finally{setBusy(false)}}
 return <div className="pol-gallery" data-card-style={d.id}>
  <div className="pol-card-stack" onTouchStart={e=>{swipe.current=e.touches[0].clientX}} onTouchEnd={e=>{if(swipe.current===null)return;const delta=e.changedTouches[0].clientX-swipe.current;swipe.current=null;if(Math.abs(delta)>45)change(delta<0?1:-1)}}>
   <canvas key="preview" ref={canvas} width={W} height={H} role="img" aria-label={'Tarjeta '+d.name+' con compromiso y logos de la Alcaldía y Escuela de Cultura Ciudadana'} style={{opacity:ready?1:.45}}/>
  </div>
  <div className="pol-gallery-nav"><button aria-label="Diseño anterior" onClick={()=>change(-1)}><ArrowLeft size={19}/></button><button className="pol-style-name" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{d.name} · {index+1}/{designs.length} ▾</button><button aria-label="Diseño siguiente" onClick={()=>change(1)}><ArrowRight size={19}/></button></div>
  {open&&<div className="pol-design-picker"><strong>Encuentra tu estilo</strong><div>{designs.map((item,i)=><button key={item.id} aria-pressed={index===i} onClick={()=>{selectDesign(i);setOpen(false)}}>{thumbs[item.id]?<img src={thumbs[item.id]} alt=""/>:<span className="pol-design-swatch" style={{background:item.bg,borderColor:item.accent}}/>}<span className="pol-design-label">{item.name}</span></button>)}</div><button onClick={()=>{selectDesign((index+1+Math.floor(Math.random()*(designs.length-1)))%designs.length);setOpen(false)}}><Shuffle size={15}/> Sorpréndeme</button></div>}
  <div className="pol-actions"><button disabled={!ready||busy} onClick={()=>void output(false)}><Download size={18}/> Descargar PNG</button><button disabled={!ready||busy} onClick={()=>void output(true)}><Share2 size={18}/> Compartir</button></div>
 </div>
}
