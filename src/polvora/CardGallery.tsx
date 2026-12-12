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
function lines(c:CanvasRenderingContext2D,value:string,x:number,y:number,maxWidth:number,size:number,color:string){
 c.font='650 '+size+'px '+body;c.textAlign='left';c.fillStyle=color;c.textBaseline='middle'
 const rows:string[]=[];let row=''
 for(const word of value.split(/\s+/)){if(row&&c.measureText(row+' '+word).width>maxWidth){rows.push(row);row=word}else row+=(row?' ':'')+word}if(row)rows.push(row)
 rows.forEach((line,i)=>c.fillText(line,x,y+i*(size+6),maxWidth))
}
async function render(canvas:HTMLCanvasElement,d:Design,name:string,selected:number[]){
 await Promise.all([document.fonts.load('750 64px '+display),document.fonts.load('650 36px '+body)])
 const [art,alcaldia,escuela]=await Promise.all([image(imagePath(d.image)),...logos.map(image)])
 canvas.width=W;canvas.height=H
 const c=canvas.getContext('2d');if(!c)throw Error('Canvas no disponible')
 rect(c,0,0,W,H,d.bg)
 const light=c.createRadialGradient(540,350,0,540,350,680);light.addColorStop(0,d.accent+'45');light.addColorStop(1,d.bg+'00');c.fillStyle=light;c.fillRect(0,0,W,1120)
 const paper='#fff7e6',dark='#57332d'
 let artBox=[150,170,780,500],panel=[65,710,950,470],panelColor=paper,panelInk=dark
 if(d.id==='farol'||d.id==='verbena'){
  c.strokeStyle=d.accent;c.lineWidth=4;c.beginPath();c.moveTo(0,100);c.quadraticCurveTo(540,280,1080,100);c.stroke()
  for(let i=0;i<9;i++){const x=60+i*120,y=100+90*(1-((x-540)/540)**2);c.fillStyle=d.accent;c.beginPath();c.arc(x,y,10,0,Math.PI*2);c.fill();star(c,x,y+45,17,d.accent)}
  if(d.id==='verbena'){artBox=[70,195,940,485];panel=[45,705,990,475];for(let i=0;i<6;i++)rect(c,40+i*175,690,125,12,i%2?d.accent:'#d67b62',6)}
 }else if(d.id==='postal'||d.id==='recuerdos'){
  c.save();c.translate(540,415);c.rotate(d.id==='postal'?-.035:.045);rect(c,-412,-245,824,540,paper,5);rect(c,-391,-224,782,454,d.id==='postal'?'#244d40':'#57332d');fit(c,art,-391,-224,782,454);rect(c,-100,-264,200,42,'#a6c5ca');c.restore();artBox=[];panel=[65,735,950,445]
  if(d.id==='recuerdos'){star(c,110,150,37,d.accent);star(c,970,610,37,d.accent)}
 }else if(d.id==='mosaico'){
  rect(c,65,190,950,495,'#163b31',32);for(let i=0;i<3;i++){rect(c,80+i*310,205,290,465,['#315b4d','#426e60','#2c5046'][i],18);star(c,225+i*310,250,22,d.accent)}artBox=[110,195,860,475];panel=[65,710,950,470]
 }else if(d.id==='manifiesto'){
  c.strokeStyle=d.accent;c.lineWidth=8;c.strokeRect(32,32,1016,1150);star(c,125,240,50,d.accent);star(c,955,580,50,d.accent);artBox=[75,180,930,505];panelColor='#fff4df'
 }else if(d.id==='refugio'){
  c.strokeStyle=d.accent;c.lineWidth=8;c.beginPath();c.moveTo(130,665);c.lineTo(130,365);c.lineTo(540,145);c.lineTo(950,365);c.lineTo(950,665);c.stroke();artBox=[130,215,820,470];panelColor='#edf5e6';panelInk=d.ink
 }else if(d.id==='luz'){
  for(let i=0;i<4;i++){c.strokeStyle=d.accent;c.lineWidth=3;c.beginPath();c.ellipse(540,425,430-i*35,235-i*17,0,Math.PI,2*Math.PI);c.stroke()}
  artBox=[70,160,940,530];panel=[60,710,960,470];panelColor='#fff4e3';panelInk=d.ink
 }else if(d.id==='cuidado'){
  rect(c,48,158,984,540,'#bcd5c7',30);c.strokeStyle=d.accent;c.lineWidth=4;c.setLineDash([10,14]);c.strokeRect(70,180,940,496);c.setLineDash([])
  for(let i=0;i<3;i++)star(c,108+i*430,205,20,d.accent)
  artBox=[135,175,810,510];panel=[65,710,950,470];panelColor='#f7fbf3';panelInk=d.ink
 }else if(d.id==='boleto'){
  rect(c,45,155,990,1030,'#fff7e6',42);c.strokeStyle=d.accent;c.lineWidth=3;c.setLineDash([12,12]);c.beginPath();c.moveTo(80,705);c.lineTo(1000,705);c.stroke();c.setLineDash([]);artBox=[175,175,730,505];panel=[65,720,950,460];panelColor='#fff7e6';panelInk=d.ink
 }
 text(c,'GACHETÁ · CELEBRA SIN PÓLVORA',540,73,36,d.ink,960)
 text(c,'Que brillen los recuerdos.',540,129,52,d.ink,970,'center',display)
 if(artBox.length)fit(c,art,artBox[0],artBox[1],artBox[2],artBox[3])
 rect(c,panel[0],panel[1],panel[2],panel[3],panelColor,d.id==='boleto'?16:26)
 const y=panel[1]
 text(c,'Mi compromiso',540,y+51,57,panelInk,900,'center',display)
 text(c,name.trim()||'Gachetá sin pólvora',540,y+117,40,panelInk,850)
 selected.forEach((n,i)=>{const yy=y+188+i*75;const x=panel[0]+50;c.strokeStyle=d.id==='manifiesto'?'#a13e34':'#34705b';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x,yy);c.lineTo(x+12,yy+12);c.lineTo(x+33,yy-15);c.stroke();lines(c,commitments[n],x+52,yy,815,32,panelInk)})
 text(c,'#GachetaSinPolvora',540,y+panel[3]-28,30,panelInk,900)
 rect(c,0,1200,W,150,'#ffffff')
 fit(c,alcaldia,120,1215,385,118);fit(c,escuela,575,1215,385,118)
 rect(c,539,1228,2,94,'#dce3df')
}
function png(canvas:HTMLCanvasElement){return new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('No se pudo exportar')),'image/png'))}
export function CardGallery({name,selected,onNotice}:{name:string;selected:number[];onNotice:(s:string)=>void}){
 const [index,setIndex]=useState(()=>Math.max(0,designs.findIndex(d=>d.id===readLocal('narrux:polvora:card-style:v2')))),[ready,setReady]=useState(false),[busy,setBusy]=useState(false),[open,setOpen]=useState(false)
 const canvas=useRef<HTMLCanvasElement>(null),swipe=useRef<number|null>(null)
 const d=designs[index]
 useEffect(()=>writeLocal('narrux:polvora:card-style:v2',d.id),[d.id])
 useEffect(()=>{let cancelled=false;setReady(false);const target=canvas.current;if(!target)return;const staging=document.createElement('canvas');render(staging,d,name,selected).then(()=>{if(cancelled)return;target.width=W;target.height=H;target.getContext('2d')?.drawImage(staging,0,0);setReady(true)}).catch(()=>{if(!cancelled)onNotice('No se pudo preparar la tarjeta. Intenta cambiar el diseño.')});return()=>{cancelled=true}},[d,name,selected,onNotice])
 function change(delta:number){setIndex(i=>(i+delta+designs.length)%designs.length)}
 async function output(share:boolean){if(!canvas.current||!ready||busy)return;setBusy(true);try{const b=await png(canvas.current);const file=new File([b],d.id==='farol'?'Gacheta-sin-polvora.png':'Gacheta-sin-polvora-'+d.id+'.png',{type:'image/png'});const message=[name.trim()?name.trim()+' se compromete a celebrar sin pólvora.':'Me comprometo a celebrar sin pólvora.',...selected.map(i=>'✓ '+commitments[i]),'#GachetaSinPolvora'].join('\n');if(share&&navigator.canShare?.({files:[file]})&&navigator.share){await navigator.share({files:[file],text:message,title:'Celebra sin pólvora'});onNotice('Tarjeta compartida.')}else{const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);if(share){try{await navigator.clipboard.writeText(message);onNotice('Tarjeta descargada y mensaje copiado.')}catch{onNotice('Tarjeta descargada para compartir.')}}else onNotice('Descarga iniciada.')}}catch(e){if(!(e instanceof DOMException&&e.name==='AbortError'))onNotice('No se pudo completar la acción. Intenta de nuevo.')}finally{setBusy(false)}}
 return <div className="pol-gallery" data-card-style={d.id}>
  <div className="pol-card-stack" onTouchStart={e=>{swipe.current=e.touches[0].clientX}} onTouchEnd={e=>{if(swipe.current===null)return;const delta=e.changedTouches[0].clientX-swipe.current;swipe.current=null;if(Math.abs(delta)>45)change(delta<0?1:-1)}}>
   <canvas ref={canvas} width={W} height={H} role="img" aria-label={'Tarjeta '+d.name+' con compromiso y logos de la Alcaldía y Escuela de Cultura Ciudadana'} style={{opacity:ready?1:.45}}/>
  </div>
  <div className="pol-gallery-nav"><button aria-label="Diseño anterior" onClick={()=>change(-1)}><ArrowLeft size={19}/></button><button className="pol-style-name" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{d.name} · {index+1}/{designs.length} ▾</button><button aria-label="Diseño siguiente" onClick={()=>change(1)}><ArrowRight size={19}/></button></div>
  {open&&<div className="pol-design-picker"><strong>Encuentra tu estilo</strong><div>{designs.map((item,i)=><button key={item.id} aria-pressed={index===i} onClick={()=>{setIndex(i);setOpen(false)}}><span style={{background:item.bg,borderColor:item.accent}}/>{item.name}</button>)}</div><button onClick={()=>{setIndex(i=>(i+1+Math.floor(Math.random()*(designs.length-1)))%designs.length);setOpen(false)}}><Shuffle size={15}/> Sorpréndeme</button></div>}
  <div className="pol-actions"><button disabled={!ready||busy} onClick={()=>void output(false)}><Download size={18}/> Descargar PNG</button><button disabled={!ready||busy} onClick={()=>void output(true)}><Share2 size={18}/> Compartir</button></div>
 </div>
}
