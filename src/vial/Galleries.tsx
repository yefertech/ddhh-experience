import { useEffect, useRef, useState } from 'react'
import type { ReactNode, PointerEvent, CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, Download, Share2, X, Images, Shuffle, Check } from 'lucide-react'
import { publicStops, styles } from './content'
import { InteractionHint } from '../ciudadania/InteractionHint'
import { personalPiece, socialPiece, downloadFile, zipPieces, type Piece } from './postcards'
type Preview=Piece&{url:string}
function usePieces(count:number,generate:(index:number)=>Promise<Piece>,first:number){
 const [state,setState]=useState<{pieces:Record<number,Preview>;error:boolean}>({pieces:{},error:false})
 const [attempt,retry]=useState(0)
 useEffect(()=>{let live=true;const urls:string[]=[];setState({pieces:{},error:false});async function run(){for(const i of [first,...Array.from({length:count},(_,j)=>j).filter(j=>j!==first)]){if(!live)return;try{const p=await generate(i);if(!live)return;const url=URL.createObjectURL(p.file);urls.push(url);setState(old=>({...old,pieces:{...old.pieces,[i]:{...p,url}}}))}catch{if(live)setState(old=>({...old,error:true}))}}}void run();return()=>{live=false;urls.forEach(u=>URL.revokeObjectURL(u))}},[count,generate,first,attempt])
 return {...state,retry:()=>retry(n=>n+1)}
}
export function Dialog({title,onClose,children}:{title:string;onClose:()=>void;children:ReactNode}){
 const ref=useRef<HTMLDialogElement>(null),close=useRef<HTMLButtonElement>(null)
 useEffect(()=>{const d=ref.current;if(!d)return;if(!d.open)d.showModal();close.current?.focus();return()=>{if(d.open)d.close()}},[])
 return createPortal(<dialog className="ciu-modal vial-modal" ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}}><div className="ciu-modal-panel"><header><h2>{title}</h2><button ref={close} type="button" aria-label="Cerrar" onClick={onClose}><X/></button></header>{children}</div></dialog>,document.body)
}
function useSwipe(change:(delta:number)=>void){const start=useRef<{x:number;y:number;id:number}|null>(null)
 return {onPointerDown:(e:PointerEvent<HTMLDivElement>)=>{if(e.button!==0||!e.isPrimary)return;start.current={x:e.clientX,y:e.clientY,id:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId)},onPointerCancel:()=>{start.current=null},onPointerUp:(e:PointerEvent<HTMLDivElement>)=>{const s=start.current;start.current=null;if(s&&s.id===e.pointerId&&Math.abs(e.clientX-s.x)>40&&Math.abs(e.clientX-s.x)>Math.abs(e.clientY-s.y)*1.25)change(e.clientX<s.x?1:-1)}}
}
type DragPhase='idle'|'dragging'|'returning'|'exiting'
type DragState={x:number;direction:number;phase:DragPhase}
const rest:DragState={x:0,direction:0,phase:'idle'}
// El gesto modifica la postal superior, no el tamaño ni la posición del mazo.
// La postal que queda debajo corresponde a la dirección del desplazamiento.
function useCardDrag(change:(delta:number)=>void,enabled:boolean,animate:boolean){
 const [drag,setDrag]=useState<DragState>(rest)
 const pointer=useRef<{id:number;x:number;y:number}|null>(null)
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null)
 function clearTimer(){if(timer.current!==null){clearTimeout(timer.current);timer.current=null}}
 useEffect(()=>()=>{if(timer.current!==null)clearTimeout(timer.current)},[])
 function reset(){clearTimer();pointer.current=null;setDrag(rest)}
 function settle(){
  clearTimer();pointer.current=null
  if(!animate){setDrag(rest);return}
  setDrag(old=>({...old,x:0,phase:'returning'}))
  timer.current=setTimeout(()=>{timer.current=null;setDrag(rest)},240)
 }
 function switchCard(delta:number,width:number){
  clearTimer();pointer.current=null
  if(!animate){setDrag(rest);change(delta);return}
  setDrag({x:-delta*(width+48),direction:delta,phase:'exiting'})
  timer.current=setTimeout(()=>{timer.current=null;change(delta);setDrag(rest)},220)
 }
 const handlers={
  onPointerDown:(e:PointerEvent<HTMLDivElement>)=>{
   if(!enabled||!e.isPrimary||e.button!==0||drag.phase==='exiting'||pointer.current)return
   clearTimer();pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY}
   e.currentTarget.setPointerCapture(e.pointerId)
   setDrag({x:0,direction:0,phase:'dragging'})
  },
  onPointerMove:(e:PointerEvent<HTMLDivElement>)=>{
   const p=pointer.current;if(!p||p.id!==e.pointerId)return
   const dx=e.clientX-p.x,dy=e.clientY-p.y
   const limit=e.currentTarget.clientWidth*1.2
   const x=Math.abs(dx)>=Math.abs(dy)*.85?Math.max(-limit,Math.min(limit,dx)):0
   setDrag({x,direction:x<0?1:x>0?-1:0,phase:'dragging'})
  },
  onPointerUp:(e:PointerEvent<HTMLDivElement>)=>{
   const p=pointer.current;if(!p||p.id!==e.pointerId)return
   const dx=e.clientX-p.x,dy=e.clientY-p.y,width=e.currentTarget.clientWidth
   pointer.current=null
   if(Math.abs(dx)>=Math.max(40,width*.18)&&Math.abs(dx)>Math.abs(dy)*1.25)switchCard(dx<0?1:-1,width)
   else settle()
  },
  onPointerCancel:(e:PointerEvent<HTMLDivElement>)=>{if(pointer.current?.id===e.pointerId)settle()},
  onLostPointerCapture:(e:PointerEvent<HTMLDivElement>)=>{if(pointer.current?.id===e.pointerId)settle()},
  onDragStart:(e:React.DragEvent<HTMLDivElement>)=>e.preventDefault()
 }
 const pose={'--vial-card-x':drag.x+'px','--vial-card-tilt':(animate?Math.max(-13,Math.min(13,drag.x/14)):0)+'deg'} as CSSProperties
 return {drag,pose,handlers,reset}
}
async function shareFiles(files:File[],all=false){if(navigator.share&&navigator.canShare?.({files})){try{await navigator.share({files,title:'El camino también es de todos',text:'#ElCaminoEsDeTodos'});return 'Compartido.'}catch(e){if(e instanceof Error&&e.name==='AbortError')return 'Acción cancelada.'}}if(all)downloadFile(await zipPieces(files),'Seguridad-vial-carrusel.zip');else downloadFile(files[0],files[0].name);return 'Descargado para compartir.'}
export function SocialGallery({initial,onClose}:{initial:number;onClose:()=>void}){
 const total=publicStops.length,start=Math.max(0,Math.min(total-1,initial)),[index,setIndex]=useState(start),{pieces,error,retry}=usePieces(total,socialPiece,start),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false)
 const current=pieces[index],ready=Object.keys(pieces).length===total
 const change=(n:number)=>setIndex(i=>(i+n+total)%total),swipe=useSwipe(change)
 async function output(all:boolean,download:boolean){if(busy||(all?!ready:!current))return;setBusy(true);try{const list=all?publicStops.map((_,i)=>pieces[i].file):[current.file];if(download){if(all)downloadFile(await zipPieces(list),'Seguridad-vial-carrusel.zip');else downloadFile(list[0],list[0].name);setNotice('Descargado.')}else setNotice(await shareFiles(list,all))}catch{setNotice('No se pudo completar la acción.')}finally{setBusy(false)}}
 return <Dialog title="Comparte la campaña." onClose={onClose}><p>Compartimos la vía, cuidamos la vida. Comparte las piezas públicas, sin datos personales.</p><div className="ciu-gallery-hint"><InteractionHint kind="swipe">Desliza la imagen o toca una miniatura</InteractionHint></div><div className="ciu-social-grid"><div className="ciu-social-main"><button aria-label="Imagen anterior" onClick={()=>change(-1)}><ArrowLeft/></button><div className="ciu-preview" {...swipe} tabIndex={0} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();change(e.key==='ArrowRight'?1:-1)}}}>{current?<img src={current.url} alt={publicStops[index].title+' '+publicStops[index].accent} data-overflow={current.overflow} data-contrast={current.minContrast.toFixed(2)}/>:<span>Preparando imagen…</span>}</div><button aria-label="Imagen siguiente" onClick={()=>change(1)}><ArrowRight/></button></div><div><div className="ciu-counter">{String(index+1).padStart(2,'0')} / {String(total).padStart(2,'0')} · {publicStops[index].place}</div><div className="ciu-thumbs">{publicStops.map((s,i)=><button key={s.id} aria-label={'Imagen '+s.place} aria-pressed={i===index} onClick={()=>setIndex(i)}>{pieces[i]?<img src={pieces[i].url} alt="" data-overflow={pieces[i].overflow} data-contrast={pieces[i].minContrast.toFixed(2)}/>:<span>{i+1}</span>}</button>)}</div><div className="ciu-export"><button disabled={!current||busy} onClick={()=>void output(false,false)}><Share2 size={17}/> Compartir imagen</button><button disabled={!current||busy} onClick={()=>void output(false,true)}><Download size={17}/> JPG</button><button disabled={!ready||busy} onClick={()=>void output(true,false)}><Images size={17}/> Compartir las {total}</button><button disabled={!ready||busy} onClick={()=>void output(true,true)}><Download size={17}/> Colección ZIP</button></div><p role="status">{notice||Object.keys(pieces).length+' de '+total+' imágenes · 1080 × 1350'}</p>{error&&<button onClick={retry}>Reintentar imágenes</button>}</div></div></Dialog>
}
export function CardDeck({name,ids,index,setIndex,onModalChange,animate=true}:{name:string;ids:number[];index:number;setIndex:(i:number)=>void;onModalChange:(b:boolean)=>void;animate?:boolean}){
 const [catalog,setCatalog]=useState(false),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false)
 const [pieces,setPieces]=useState<Record<number,Preview>>({}),[error,setError]=useState(false),[retry,setRetry]=useState(0)
 const signature=ids.join(','),first=useRef(index),trigger=useRef<HTMLButtonElement>(null)
 useEffect(()=>{let live=true;const urls:string[]=[];setPieces({});setError(false);const selected=signature.split(',').filter(Boolean).map(Number);async function run(){for(const i of [first.current,...styles.map((_,j)=>j).filter(j=>j!==first.current)]){if(!live)return;try{const p=await personalPiece(i,name,selected);if(!live)return;const url=URL.createObjectURL(p.file);urls.push(url);setPieces(old=>({...old,[i]:{...p,url}}))}catch{if(live)setError(true)}}}void run();return()=>{live=false;urls.forEach(u=>URL.revokeObjectURL(u))}},[name,signature,retry])
 const current=pieces[index]
 const slide=useCardDrag(n=>setIndex((index+n+styles.length)%styles.length),Boolean(current)&&!catalog,animate)
 const beneath=slide.drag.direction?pieces[(index+slide.drag.direction+styles.length)%styles.length]:undefined
 const change=(n:number)=>{slide.reset();setIndex((index+n+styles.length)%styles.length)}
 function toggle(value:boolean){slide.reset();setCatalog(value);onModalChange(value);if(!value)requestAnimationFrame(()=>trigger.current?.focus())}
 async function share(){if(!current||busy)return;setBusy(true);try{setNotice(await shareFiles([current.file]))}catch{setNotice('No se pudo compartir.')}finally{setBusy(false)}}
 return <div className="ciu-deck"><div className="ciu-deck-space"><div className="ciu-deck-stack vial-swipe-stack" {...slide.handlers} style={slide.pose} data-drag-phase={slide.drag.phase} data-drag-motion={animate?'on':'off'} tabIndex={0} role="group" aria-label="Desliza para cambiar de postal" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();change(e.key==='ArrowRight'?1:-1)}}}>{beneath&&<div className="vial-drag-underlay" aria-hidden="true" style={{backgroundImage:'url("'+beneath.url+'")'}}/>}{current?<img key={index} className="vial-drag-card" draggable={false} src={current.url} alt={'Postal '+styles[index]} data-overflow={current.overflow} data-contrast={current.minContrast.toFixed(2)}/>:<span>{error?'No se pudo generar la postal.':'Revelando postal…'}</span>}</div></div><div className="ciu-deck-nav"><button aria-label="Diseño anterior" onClick={()=>change(-1)}><ArrowLeft size={18}/></button><button ref={trigger} aria-haspopup="dialog" title="Abrir catálogo de diseños" onClick={()=>toggle(true)}>{styles[index]} · {index+1}/10 <Images size={16}/></button><button aria-label="Diseño siguiente" onClick={()=>change(1)}><ArrowRight size={18}/></button></div><div className="ciu-export"><button disabled={!current||busy} onClick={()=>current&&downloadFile(current.file,current.file.name)}><Download size={17}/> PNG</button><button disabled={!current||busy} onClick={()=>void share()}><Share2 size={17}/> Compartir</button></div>{notice&&<small role="status">{notice}</small>}{error&&<button className="ciu-link" onClick={()=>setRetry(n=>n+1)}>Reintentar postales</button>}{catalog&&<Dialog title="Encuentra tu postal." onClose={()=>toggle(false)}><p>Diez maneras de compartir tu compromiso vial. <InteractionHint>Elige un diseño</InteractionHint></p><div className="ciu-catalog">{styles.map((s,i)=><button key={s} aria-pressed={i===index} onClick={()=>{setIndex(i);toggle(false)}}>{pieces[i]?<img src={pieces[i].url} alt="" data-overflow={pieces[i].overflow} data-contrast={pieces[i].minContrast.toFixed(2)}/>:<span>Preparando…</span>}<strong>{s} {i===index&&<Check size={15}/>}</strong></button>)}</div><button className="ciu-surprise" onClick={()=>{setIndex((index+1+Math.floor(Math.random()*(styles.length-1)))%styles.length);toggle(false)}}><Shuffle size={18}/> Sorpréndeme</button></Dialog>}</div>
}
