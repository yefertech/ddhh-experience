import { useEffect, useRef, useState } from 'react'
import type { RefObject, PointerEvent, KeyboardEvent } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Download, Share2, Copy, Pencil, LayoutGrid, ChevronDown, Check } from 'lucide-react'
import { rights } from '../content/rights'
import { getDonCivico } from '../content/donCivico'
import { getCommitmentSuggestions, type Commitment } from '../content/commitments'
import { CardIcon, ClosingMotif, ShareCard, PosterCard, CollageCard, ManifestoCard, ConstellationCard, RootsCard, PostcardCard, MosaicCard, RibbonCard, CoverCard, CARD_STYLES, CARD_STYLE_LABELS, HASHTAG, type CardStyle } from './ClosingArtwork'
import { cardFile, downloadCard, embedCharacter, loadCardFonts, shareMessage } from './shareCard'
import { CardGallery } from './CardGallery'
import { CardCelebration, CELEBRATION_MS } from './CardCelebration'
import { readLocal, writeLocal } from '../experience/localPreferences'
import './ClosingScene.css'

type Props={heading:RefObject<HTMLHeadingElement|null>;value:Commitment;signature:string|null;onSignature:(name:string|null)=>void;activeMotion:boolean}

// Solo un cambio voluntario fija un diseño. La última sorpresa se recuerda
// aparte para evitar repetirla inmediatamente al volver sin haber elegido.
const PREFERRED_STYLE_KEY='ddhh-gacheta:card-style:v1'
const LAST_RANDOM_STYLE_KEY='ddhh-gacheta:last-random-card-style:v1'
const fallbackStyles:Record<string,CardStyle>={}
function readStyle(key:string):CardStyle|null{
  let value:string|null
  try{value=readLocal(key)??fallbackStyles[key]??null}
  catch{value=fallbackStyles[key]??null}
  return CARD_STYLES.find(variant=>variant===value)??null
}
function rememberStyle(key:string,value:CardStyle){
  fallbackStyles[key]=value
  try{writeLocal(key,value)}catch{/* La navegación interna conserva la elección en memoria. */}
}
function initialCardStyle():CardStyle{
  const preferred=readStyle(PREFERRED_STYLE_KEY)
  if(preferred)return preferred
  const previous=readStyle(LAST_RANDOM_STYLE_KEY)
  const candidates=CARD_STYLES.filter(variant=>variant!==previous)
  return candidates[Math.floor(Math.random()*candidates.length)]??CARD_STYLES[0]
}
export function ClosingScene({heading,value,signature,onSignature,activeMotion}:Props){
  const [draft,setDraft]=useState(signature??'')
  const [resources,setResources]=useState<{image:string;logos:[string,string]}|null>(null)
  const [style,setStyle]=useState<CardStyle>(initialCardStyle)
  const entryStyle=useRef(style)
  const [files,setFiles]=useState<Partial<Record<CardStyle,File>>>({})
  const file=files[style]
  const [thumbnails,setThumbnails]=useState<Partial<Record<CardStyle,string>>>({})
  const [galleryOpen,setGalleryOpen]=useState(false)
  const [celebrating,setCelebrating]=useState(false)
  const [feedback,setFeedback]=useState<{kind:'download'|'copy'}|null>(null)
  const galleryTrigger=useRef<HTMLButtonElement>(null)
  function closeGallery(){setGalleryOpen(false);galleryTrigger.current?.focus({preventScroll:true})}
  const [dragging,setDragging]=useState(false)
  const [guideSeen,setGuideSeen]=useState(false)
  const gesture=useRef<{x:number;y:number;id:number}|null>(null)
  const [error,setError]=useState('')
  const [notice,setNotice]=useState('')
  const [showDescription,setShowDescription]=useState(false)
  const [sharing,setSharing]=useState(false)
  const shareLock=useRef(false)
  const [retry,setRetry]=useState(0)
  const svg=useRef<SVGSVGElement>(null)
  const poster=useRef<SVGSVGElement>(null)
  const collage=useRef<SVGSVGElement>(null)
  const manifesto=useRef<SVGSVGElement>(null)
  const constellation=useRef<SVGSVGElement>(null)
  const roots=useRef<SVGSVGElement>(null)
  const postcard=useRef<SVGSVGElement>(null)
  const mosaic=useRef<SVGSVGElement>(null)
  const ribbon=useRef<SVGSVGElement>(null)
  const cover=useRef<SVGSVGElement>(null)
  const choices=getCommitmentSuggestions(value)
  const right=choices.length?rights.find(r=>r.id===value.rightId):undefined
  const actions=choices.map(item=>item.text)
  const asset=getDonCivico(right?.id??'bienvenida')
  const caption=shareMessage(right?.title,actions)
  const revealed=signature!==null
  const showCelebration=celebrating&&revealed&&activeMotion
  const celebrationMessage='Tu compromiso cuenta.'

  useEffect(()=>{
    if(revealed&&!readStyle(PREFERRED_STYLE_KEY))rememberStyle(LAST_RANDOM_STYLE_KEY,style)
  },[revealed,style])
  useEffect(()=>{
    let cancelled=false
    if(!revealed)return
    Promise.all([embedCharacter(asset.webp800),embedCharacter('assets/identidad/alcaldia.webp'),embedCharacter('assets/identidad/escuela.webp'),loadCardFonts()])
      .then(([image,alcaldia,escuela])=>{if(!cancelled)setResources({image,logos:[alcaldia,escuela]})})
      .catch(()=>{if(!cancelled)setError('No se pudieron cargar las ilustraciones o tipografías. Intenta nuevamente.')})
    return ()=>{cancelled=true}
  },[revealed,asset.webp800,retry])
  useEffect(()=>{
    let cancelled=false
    if(!revealed||!resources||!svg.current||!poster.current||!collage.current||!manifesto.current||!constellation.current||!roots.current||!postcard.current||!mosaic.current||!ribbon.current||!cover.current)return
    const jobs=[['editorial',svg.current],['poster',poster.current],['collage',collage.current],['manifesto',manifesto.current],['constellation',constellation.current],['roots',roots.current],['postcard',postcard.current],['mosaic',mosaic.current],['ribbon',ribbon.current],['cover',cover.current]] as const
    // Preparar primero el diseño de entrada, incluso si es el décimo.
    // El resto se genera en serie sin reiniciar el trabajo al deslizar.
    const first=entryStyle.current
    const ordered=[...jobs].sort(([a],[b])=>Number(b===first)-Number(a===first))
    async function prepare(){
      for(const [variant,node] of ordered){
        if(cancelled)return
        try{const result=await cardFile(node,undefined,preview=>{if(!cancelled)setThumbnails(old=>({...old,[variant]:preview}))});if(!cancelled)setFiles(old=>({...old,[variant]:result}))}
        catch{if(!cancelled)setError('No se pudo preparar una tarjeta. Intenta nuevamente.')}
      }
    }
    void prepare()
    return ()=>{cancelled=true}
  },[revealed,resources,signature,retry])
  useEffect(()=>{
    if(!celebrating)return
    if(!activeMotion||!revealed){setCelebrating(false);return}
    const timer=window.setTimeout(()=>setCelebrating(false),CELEBRATION_MS)
    return ()=>window.clearTimeout(timer)
  },[celebrating,activeMotion,revealed])
  useEffect(()=>{
    if(revealed&&!showCelebration)heading.current?.focus({preventScroll:true})
  },[revealed,showCelebration,heading])
  useEffect(()=>{
    if(!feedback)return
    const timer=window.setTimeout(()=>setFeedback(null),1700)
    return ()=>window.clearTimeout(timer)
  },[feedback])

  function selectStyle(next:CardStyle){
    if(next===style)return
    rememberStyle(PREFERRED_STYLE_KEY,next)
    setStyle(next);setGuideSeen(true);setNotice('');setFeedback(null);setShowDescription(false)
  }
  function shiftStyle(direction:number){
    const index=CARD_STYLES.indexOf(style)
    selectStyle(CARD_STYLES[(index+direction+CARD_STYLES.length)%CARD_STYLES.length])
  }
  function depth(variant:CardStyle){return (CARD_STYLES.indexOf(variant)-CARD_STYLES.indexOf(style)+CARD_STYLES.length)%CARD_STYLES.length}
  function startGesture(event:PointerEvent<HTMLDivElement>){
    if(!event.isPrimary||event.button!==0)return
    gesture.current={x:event.clientX,y:event.clientY,id:event.pointerId}
    setDragging(true);event.currentTarget.setPointerCapture(event.pointerId)
  }
  function moveGesture(event:PointerEvent<HTMLDivElement>){
    const start=gesture.current
    if(!start||start.id!==event.pointerId)return
    const dx=event.clientX-start.x,dy=event.clientY-start.y
    if(Math.abs(dx)>Math.abs(dy))event.currentTarget.style.setProperty('--deck-drag',Math.max(-70,Math.min(70,dx*.55))+'px')
  }
  function finishGesture(event:PointerEvent<HTMLDivElement>,cancelled=false){
    const start=gesture.current
    if(!start||start.id!==event.pointerId)return
    gesture.current=null;setDragging(false);event.currentTarget.style.removeProperty('--deck-drag')
    if(!cancelled&&Math.abs(event.clientX-start.x)>42&&Math.abs(event.clientX-start.x)>Math.abs(event.clientY-start.y)*1.25)shiftStyle(event.clientX<start.x?1:-1)
  }
  function deckKey(event:KeyboardEvent<HTMLDivElement>){
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return
    event.preventDefault();event.stopPropagation()
    if(event.key==='Home')selectStyle('editorial');else if(event.key==='End')selectStyle(CARD_STYLES[CARD_STYLES.length-1]);else shiftStyle(event.key==='ArrowRight'?1:-1)
  }
  function confirm(name:string){
    entryStyle.current=style
    setError('');setNotice(activeMotion?'':celebrationMessage);setFeedback(null);setShowDescription(false);setFiles({});setThumbnails({});setResources(null)
    setCelebrating(activeMotion)
    onSignature(Array.from(name.trim().replace(/\s+/g,' ')).slice(0,32).join(''))
  }
  function edit(){
    setDraft(signature??'');setFiles({});setThumbnails({});setResources(null);setShowDescription(false);setNotice('');setError('');setCelebrating(false);setFeedback(null)
    onSignature(null)
  }
  function requestDownload(){
    if(!file)return
    setFeedback(null)
    try{
      downloadCard(file)
      // El navegador recibe la solicitud; no podemos saber si el usuario guardó el archivo.
      setNotice('Descarga iniciada.')
      setFeedback({kind:'download'})
    }catch{setNotice('No se pudo iniciar la descarga. Intenta nuevamente.')}
  }
  // El archivo seleccionado es obligatorio: nunca se sustituye por una URL
  // ni por una publicación de texto. La aplicación receptora la elige el usuario.
  async function nativeShare(){
    if(!file||shareLock.current)return
    setNotice('');setFeedback(null);setShowDescription(false)
    const files=[file]
    shareLock.current=true
    setSharing(true)
    try{
      if(typeof navigator.share==='function'&&navigator.canShare?.({files})){
        const data:ShareData={files,text:caption}
        if(navigator.canShare(data)){
          await navigator.share(data)
        }else{
          await navigator.share({files})
          setNotice('Puedes copiar la descripción para acompañar tu imagen.')
        }
      }else{
        // En escritorio, navegadores sin Web Share o conexiones no seguras,
        // la alternativa conserva el PNG y no abre un diálogo de texto.
        downloadCard(file)
        setFeedback({kind:'download'})
        setNotice('Adjunta el PNG descargado en tu red social. Puedes copiar la descripción.')
      }
    }catch(e){
      if(!(e instanceof DOMException&&e.name==='AbortError')){
        setNotice('No se pudo compartir la imagen. Descarga el PNG y adjúntalo en tu red social.')
      }
    }finally{
      shareLock.current=false
      setSharing(false)
    }
  }
  async function copyCaption(){
    setFeedback(null)
    try{await navigator.clipboard.writeText(caption);setShowDescription(false);setNotice('Descripción copiada.');setFeedback({kind:'copy'})}
    catch{setShowDescription(true);setNotice('Selecciona y copia la descripción.')}
  }
  return <div className={'closing-experience '+(revealed?'closing-revealed':'closing-question')} data-card-ready={Boolean(file)} data-card-style={style} data-celebrating={showCelebration}>
    {!revealed?<div className="closing-name">
      <CardIcon/>
      <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline closing-name-title"><span className="word-mask"><span>Lleva este mensaje</span></span><span className="word-mask accent"><span>contigo.</span></span></h1>
      <p>Esta tarjeta es tuya. ¿Cómo quieres firmarla?</p>
      <form onSubmit={event=>{event.preventDefault();confirm(draft)}}>
        <label htmlFor="signature">Tu nombre o apodo</label>
        <div className="closing-sign-input"><input id="signature" autoComplete="off" maxLength={32} value={draft} onChange={event=>setDraft(event.target.value)} placeholder="Escribe aquí" /><button type="submit" aria-label="Revelar mi tarjeta"><ArrowRight size={24}/></button></div>
        <button type="button" className="closing-skip" onClick={()=>confirm('')}>Continuar sin nombre</button>
      </form>
      <small>Tu nombre se recuerda solo en esta sesión. No se envía a ningún servidor.</small>
    </div>:<>
      <div className="closing-preview" inert={showCelebration}>{resources?<div className="closing-deck" aria-label="Elige el diseño de tu tarjeta">
        <div className="card-stack" role="group" aria-label="Desliza o usa las flechas del teclado para cambiar el diseño" aria-describedby="deck-guide" tabIndex={0} data-dragging={dragging} onKeyDown={deckKey} onPointerDown={startGesture} onPointerMove={moveGesture} onPointerUp={event=>finishGesture(event)} onPointerCancel={event=>finishGesture(event,true)} onLostPointerCapture={event=>finishGesture(event,true)}>
          <div className="card-stack-face" data-face="editorial" data-depth={depth("editorial")} data-active={style==='editorial'} aria-hidden={style!=='editorial'}>
            <div className="closing-paper"><ShareCard svgRef={svg} right={right} name={signature} actions={choices} image={resources.image} logos={resources.logos}/></div>
          </div>
          <div className="card-stack-face" data-face="poster" data-depth={depth("poster")} data-active={style==='poster'} aria-hidden={style!=='poster'}>
            <div className="closing-paper"><PosterCard svgRef={poster} right={right} name={signature} actions={choices} image={resources.image} logos={resources.logos}/></div>
          </div>
          <div className="card-stack-face" data-face="collage" data-depth={depth("collage")} data-active={style==='collage'} aria-hidden={style!=='collage'}>
            <div className="closing-paper"><CollageCard svgRef={collage} right={right} name={signature} actions={choices} image={resources.image} logos={resources.logos}/></div>
          </div>
          <div className="card-stack-face" data-face="manifesto" data-depth={depth("manifesto")} data-active={style==='manifesto'} aria-hidden={style!=='manifesto'}>
            <div className="closing-paper"><ManifestoCard svgRef={manifesto} right={right} name={signature} actions={choices} image={resources.image} logos={resources.logos}/></div>
          </div>
          <div className="card-stack-face" data-face="constellation" data-depth={depth("constellation")} data-active={style==='constellation'} aria-hidden={style!=='constellation'}>
            <div className="closing-paper"><ConstellationCard svgRef={constellation} right={right} name={signature} actions={choices} image={resources.image} logos={resources.logos}/></div>
          </div>
          <div className="card-stack-face" data-face="roots" data-depth={depth("roots")} data-active={style==='roots'} aria-hidden={style!=='roots'}>
            <div className="closing-paper"><RootsCard svgRef={roots} right={right} name={signature} actions={choices} image={resources.image} logos={resources.logos}/></div>
          </div>
          <div className="card-stack-face" data-face="postcard" data-depth={depth("postcard")} data-active={style==='postcard'} aria-hidden={style!=='postcard'}>
            <div className="closing-paper"><PostcardCard svgRef={postcard} right={right} name={signature} actions={choices} image={resources.image} logos={resources.logos}/></div>
          </div>
          <div className="card-stack-face" data-face="mosaic" data-depth={depth("mosaic")} data-active={style==='mosaic'} aria-hidden={style!=='mosaic'}>
            <div className="closing-paper"><MosaicCard svgRef={mosaic} right={right} name={signature} actions={choices} image={resources.image} logos={resources.logos}/></div>
          </div>
          <div className="card-stack-face" data-face="ribbon" data-depth={depth("ribbon")} data-active={style==='ribbon'} aria-hidden={style!=='ribbon'}>
            <div className="closing-paper"><RibbonCard svgRef={ribbon} right={right} name={signature} actions={choices} image={resources.image} logos={resources.logos}/></div>
          </div>
          <div className="card-stack-face" data-face="cover" data-depth={depth("cover")} data-active={style==='cover'} aria-hidden={style!=='cover'}>
            <div className="closing-paper"><CoverCard svgRef={cover} right={right} name={signature} actions={choices} image={resources.image} logos={resources.logos}/></div>
          </div>
        </div>
        <div className="card-deck-controls">
          <button type="button" className="deck-arrow" aria-label="Diseño anterior" onClick={()=>shiftStyle(-1)}><ChevronLeft size={21}/></button>
          <div className="deck-choice"><button ref={galleryTrigger} type="button" className="deck-gallery-trigger" aria-label={'Explorar diseños: '+CARD_STYLE_LABELS[style]} aria-haspopup="dialog" aria-expanded={galleryOpen} onClick={()=>setGalleryOpen(true)}><LayoutGrid size={13} aria-hidden="true"/><span aria-live="polite">{CARD_STYLE_LABELS[style]}</span><ChevronDown size={13} aria-hidden="true"/></button><span className="deck-marks">{CARD_STYLES.map(variant=><button key={variant} type="button" aria-label={'Elegir diseño '+CARD_STYLE_LABELS[variant]} aria-pressed={style===variant} onClick={()=>selectStyle(variant)}><i data-current={style===variant}/></button>)}</span></div>
          <button type="button" className="deck-arrow" aria-label="Siguiente diseño" onClick={()=>shiftStyle(1)}><ChevronRight size={21}/></button>
        </div>
        <div className="deck-guide" id="deck-guide" data-seen={guideSeen}>
          <svg viewBox="0 0 44 22" width="34" height="17" fill="none" aria-hidden="true">
            <path d="M3 4h38M3 4l4-3M3 4l4 3M41 4l-4-3M41 4l-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity=".65"/>
            <g className="deck-guide-hand"><path d="M18 14V8a1.8 1.8 0 0 1 3.6 0v4l1.4-1a1.8 1.8 0 0 1 2.5 1l1-.5a1.8 1.8 0 0 1 2.2 1.6c1.9-.7 2.7.7 2.2 2.5L29 20H20l-4-4a1.5 1.5 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" fill="none"/></g>
          </svg>
          <span>Desliza la tarjeta para cambiar de diseño</span>
        </div>
      </div>:<div className="closing-preparing" aria-label="Preparando tarjeta"><CardIcon/></div>}</div>
      <div className="closing-copy" inert={showCelebration}>
        <ClosingMotif right={right}/>
        <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline closing-title"><span className="word-mask"><span>Lleva este mensaje</span></span><span className="word-mask accent"><span>contigo.</span></span></h1>
        <p className="closing-lead">{signature?signature+', tu mensaje puede inspirar a otros.':'Un mensaje de Gachetá para compartir con el mundo.'}</p>
        <div className="closing-actions">
          <button type="button" className="closing-primary" disabled={!file} data-confirmed={feedback?.kind==='download'} onClick={requestDownload}><span className="closing-action-icon" aria-hidden="true">{feedback?.kind==='download'?<Check size={18}/>:<Download size={18}/>}</span> Descargar PNG</button>
          <button type="button" className="closing-secondary" disabled={!file||sharing} onClick={()=>void nativeShare()}><Share2 size={18}/> Compartir tarjeta</button>
        </div>
        <div className="closing-meta"><span>{HASHTAG}</span><button type="button" onClick={edit}><Pencil size={14}/> Cambiar nombre</button><button type="button" data-confirmed={feedback?.kind==='copy'} onClick={copyCaption}><span className="closing-action-icon" aria-hidden="true">{feedback?.kind==='copy'?<Check size={14}/>:<Copy size={14}/>}</span> Copiar texto</button></div>
        {showDescription&&<div className="closing-network" role="region" aria-label="Descripción de la tarjeta">
          <textarea aria-label="Descripción para compartir" readOnly value={caption} rows={2} onFocus={e=>e.target.select()}/>
          <button type="button" onClick={()=>setShowDescription(false)}>Cerrar</button>
        </div>}
        <div className="closing-status" role="status" data-confirmed={Boolean(feedback&&!error)}>{error?<>{error} <button type="button" onClick={()=>{setError('');setRetry(v=>v+1)}}>Reintentar</button></>:notice||(!file?'Preparando tu imagen…':CARD_STYLE_LABELS[style]+' · PNG 1080 × 1350')}</div>
      </div>
      {showCelebration&&<CardCelebration message={celebrationMessage} thumbnail={thumbnails[style]} styleName={CARD_STYLE_LABELS[style]} onSkip={()=>setCelebrating(false)}/>}
      {galleryOpen&&<CardGallery current={style} thumbnails={thumbnails} activeMotion={activeMotion} onClose={closeGallery} onSelect={variant=>{selectStyle(variant);closeGallery()}}/>}
    </>}
  </div>
}
