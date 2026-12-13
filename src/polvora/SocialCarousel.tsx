import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, Download, Share2, X, Images, Check, RefreshCw } from 'lucide-react'
import { downloadFile, socialPiece, zipPieces, socialScenes, socialIndexForScene } from './socialPieces'
import './SocialCarousel.css'

type Preview={file:File;url:string;overflow:boolean}
export function SocialCarousel({initial,onClose,motion}:{initial:number;onClose:()=>void;motion:boolean}){
 const startIndex=socialIndexForScene(initial),total=socialScenes.length
 const [index,setIndex]=useState(startIndex),[pieces,setPieces]=useState<Record<number,Preview>>({}),[errors,setErrors]=useState<number[]>([]),[attempt,setAttempt]=useState(0),[busy,setBusy]=useState(false),[notice,setNotice]=useState('')
 const dialog=useRef<HTMLDialogElement>(null),close=useRef<HTMLButtonElement>(null),touch=useRef<{x:number;y:number}|null>(null)
 const urls=useRef(new Map<number,Preview>())
 useEffect(()=>{const node=dialog.current;if(!node)return;node.showModal();close.current?.focus({preventScroll:true});return()=>{if(node.open)node.close();for(const p of urls.current.values())URL.revokeObjectURL(p.url);urls.current.clear()}},[])
 useEffect(()=>{
  let cancelled=false
  async function prepare(){
   for(const n of [startIndex,...socialScenes.map((_,i)=>i).filter(i=>i!==startIndex)]){
    if(cancelled)return
    if(urls.current.has(n))continue
    try{const result=await socialPiece(n);if(cancelled)return;const p={...result,url:URL.createObjectURL(result.file)};urls.current.set(n,p);setPieces(old=>({...old,[n]:p}));setErrors(old=>old.filter(i=>i!==n))}
    catch{if(!cancelled)setErrors(old=>old.includes(n)?old:[...old,n])}
   }
  }
  void prepare();return()=>{cancelled=true}
 },[startIndex,attempt])
 const current=pieces[index],count=Object.keys(pieces).length,allReady=count===total
 function move(delta:number){setIndex(i=>(i+delta+total)%total);setNotice('')}
 function dismiss(){dialog.current?.close();onClose()}
 async function share(all:boolean){
  if(busy||(!all&&!current)||(all&&!allReady))return
  const files=all?socialScenes.map((_,i)=>pieces[i].file):[current.file]
  setBusy(true);setNotice('')
  try{
   if(navigator.share&&navigator.canShare?.({files})){
    try{await navigator.share({files,title:'Celebra sin pólvora',text:'#GachetaSinPolvora · Que brillen los recuerdos. No la pólvora.'});setNotice('Imágenes compartidas.');return}
    catch(error){if(error instanceof Error&&error.name==='AbortError')return;setNotice('El dispositivo no permitió compartir. Puedes descargar las imágenes.')}
   }
   if(all){downloadFile(await zipPieces(files),'Gacheta-sin-polvora-carrusel.zip');setNotice('Colección descargada en ZIP. Extrae las ocho imágenes y publícalas juntas.')}
   else{downloadFile(files[0],files[0].name);setNotice('Imagen descargada para compartir.')}
  }catch{setNotice('No se pudo completar la acción. Intenta de nuevo.')}finally{setBusy(false)}
 }
 async function downloadAll(){if(!allReady||busy)return;setBusy(true);try{downloadFile(await zipPieces(socialScenes.map((_,i)=>pieces[i].file)),'Gacheta-sin-polvora-carrusel.zip');setNotice('Colección descargada en ZIP.')}catch{setNotice('No se pudo descargar la colección.')}finally{setBusy(false)}}
 return createPortal(<dialog ref={dialog} className="style-gallery pol-style-gallery pol-social-dialog" data-motion={motion?'on':'off'} aria-labelledby="pol-social-title" onCancel={e=>{e.preventDefault();dismiss()}} onClick={e=>{e.stopPropagation();if(e.target===e.currentTarget)dismiss()}} onWheel={e=>e.stopPropagation()} onTouchStart={e=>e.stopPropagation()} onTouchEnd={e=>e.stopPropagation()} onKeyDown={e=>{e.stopPropagation();if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}}>
  <div className="style-gallery-panel pol-social-panel">
   <header className="style-gallery-header"><div><h2 id="pol-social-title">Comparte <span>la campaña.</span></h2><p>Ocho imágenes, un mismo compromiso. Elige una imagen o comparte toda la colección.</p></div><button ref={close} type="button" className="style-gallery-close" aria-label="Cerrar carrusel" onClick={dismiss}><X size={22}/></button></header>
   <div className="pol-social-main">
    <div className="pol-social-view">
     <button type="button" className="pol-social-arrow" aria-label="Imagen anterior" onClick={()=>move(-1)}><ArrowLeft size={20}/></button>
     <div className="pol-social-picture" onTouchStart={e=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}} onTouchCancel={()=>{touch.current=null}} onTouchEnd={e=>{const start=touch.current;touch.current=null;if(!start)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.25)move(dx<0?1:-1)}}>
      {current?<img key={index} src={current.url} width="1080" height="1350" data-overflow={current.overflow} alt={socialScenes[index].title+' '+socialScenes[index].accent+' · Pie con logos de la Alcaldía y Escuela de Cultura Ciudadana'}/>:<div className="pol-social-loading"><Images size={32}/><span>{errors.includes(index)?'No se pudo preparar esta imagen.':'Preparando imagen…'}</span>{errors.includes(index)&&<button type="button" onClick={()=>setAttempt(n=>n+1)}><RefreshCw size={16}/> Reintentar</button>}</div>}
     </div>
     <button type="button" className="pol-social-arrow" aria-label="Imagen siguiente" onClick={()=>move(1)}><ArrowRight size={20}/></button>
    </div>
    <div className="pol-social-details">
     <div className="pol-social-counter" aria-live="polite"><strong>{String(index+1).padStart(2,'0')} / {String(total).padStart(2,'0')}</strong><span>{socialScenes[index].tag.replace(/^\d+ · /,'')}</span></div>
     <div className="pol-social-thumbs" aria-label="Escenas del carrusel">{socialScenes.map((s,i)=><button key={s.id} type="button" aria-label={'Imagen '+(i+1)+': '+s.tag.replace(/^\d+ · /,'')} aria-pressed={i===index} onClick={()=>{setIndex(i);setNotice('')}}>{pieces[i]?<img src={pieces[i].url} alt="" width="108" height="135"/>:<span>{String(i+1).padStart(2,'0')}</span>}{i===index&&<span className="pol-social-current"><Check size={12}/></span>}</button>)}</div>
     <div className="pol-social-actions"><button type="button" disabled={!current||busy} onClick={()=>void share(false)}><Share2 size={18}/> Compartir imagen</button><button type="button" disabled={!current||busy} onClick={()=>{downloadFile(current.file,current.file.name);setNotice('Imagen descargada.')}}><Download size={18}/> Descargar JPG</button><button type="button" className="pol-social-all" disabled={!allReady||busy} onClick={()=>void share(true)}><Images size={18}/> Compartir las {total} imágenes</button><button type="button" disabled={!allReady||busy} onClick={()=>void downloadAll()}><Download size={18}/> Descargar colección ZIP</button></div>
     <p className="pol-social-progress" role="status">{notice||(!allReady?count+' de '+total+' imágenes preparadas':total+' imágenes · 1080 × 1350 px · listas para publicar')}</p>
     {errors.length>0&&<button type="button" className="pol-social-retry" onClick={()=>setAttempt(n=>n+1)}><RefreshCw size={15}/> Reintentar imágenes pendientes</button>}
    </div>
   </div>
  </div>
 </dialog>,document.body)
}
