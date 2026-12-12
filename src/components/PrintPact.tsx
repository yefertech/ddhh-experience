import { useEffect, useMemo, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { createPortal } from 'react-dom'
import { Download, FilePenLine, FileText, Printer, X } from 'lucide-react'
import { getDonCivico } from '../content/donCivico'
import { embedCharacter, loadCardFonts, cardFile, downloadCard } from '../scenes/shareCard'
import { configuredPrintUrl, qrArtwork } from './printQrCode'
import { PactArtwork, PACT_WIDTH, PACT_HEIGHT, type PactArt } from './PactArtwork'
import { pactPdf } from './pactPdf'
import './PrintPact.css'

const CANONICAL='https://ddhh-experience.netlify.app/campanas/derechos-humanos/'
type Props={activeMotion:boolean;onClose:()=>void;returnFocus:RefObject<HTMLButtonElement|null>}
export default function PrintPact({activeMotion,onClose,returnFocus}:Props){
  const dialog=useRef<HTMLDialogElement>(null),svg=useRef<SVGSVGElement>(null)
  const [art,setArt]=useState<PactArt|null>(null)
  const [png,setPng]=useState<File|null>(null)
  const [pdf,setPdf]=useState<File|null>(null)
  const [imageUrl,setImageUrl]=useState('')
  const [printReady,setPrintReady]=useState(false)
  const [error,setError]=useState('')
  const [notice,setNotice]=useState('')
  const [retry,setRetry]=useState(0)
  const {url,code}=useMemo(()=>{
    const configured=configuredPrintUrl()??CANONICAL
    try{return {url:configured,code:qrArtwork(configured)}}catch{return {url:CANONICAL,code:qrArtwork(CANONICAL)}}
  },[])
  function dismiss(){
    dialog.current?.close()
    onClose()
    returnFocus.current?.focus({preventScroll:true})
  }
  useEffect(()=>{
    const node=dialog.current
    if(node&&!node.open)node.showModal()
    return ()=>{if(node?.open)node.close()}
  },[])
  useEffect(()=>{
    let cancelled=false
    Promise.all([embedCharacter(getDonCivico('bienvenida').webp800),embedCharacter('assets/identidad/alcaldia.webp'),embedCharacter('assets/identidad/escuela.webp'),loadCardFonts()])
      .then(([image,alcaldia,escuela])=>{if(!cancelled)setArt({image,logos:[alcaldia,escuela]})})
      .catch(()=>{if(!cancelled)setError('No se pudieron cargar las ilustraciones. Vuelve a intentarlo.')})
    return ()=>{cancelled=true}
  },[retry])
  useEffect(()=>{
    let cancelled=false
    if(!art||!svg.current)return
    cardFile(svg.current,{width:PACT_WIDTH,height:PACT_HEIGHT,filename:'DDHH-Gacheta-2026-Pacto-carta.png'})
      .then(async file=>{
        if(cancelled)return
        setPng(file)
        try{const result=await pactPdf(file);if(!cancelled)setPdf(result)}
        catch{if(!cancelled)setError('No se pudo preparar el PDF. El PNG sigue disponible.')}
      })
      .catch(()=>{if(!cancelled)setError('No se pudo preparar el afiche. Vuelve a intentarlo.')})
    return ()=>{cancelled=true}
  },[art])
  useEffect(()=>{
    if(!png)return
    const src=URL.createObjectURL(png)
    setImageUrl(src)
    return ()=>URL.revokeObjectURL(src)
  },[png])
  function reset(){
    setArt(null);setPng(null);setPdf(null);setImageUrl('');setPrintReady(false);setError('');setNotice('');setRetry(n=>n+1)
  }
  function save(file:File|null){
    if(!file)return
    try{downloadCard(file);setNotice('Descarga iniciada.')}
    catch{setNotice('No se pudo iniciar la descarga. Intenta nuevamente.')}
  }
  return createPortal(<dialog ref={dialog} className="pact-dialog" data-motion={activeMotion?'on':'off'} aria-labelledby="pact-title"
    onCancel={event=>{event.preventDefault();dismiss()}} onClick={event=>{event.stopPropagation();if(event.target===event.currentTarget)dismiss()}}
    onPointerDown={event=>event.stopPropagation()} onPointerUp={event=>event.stopPropagation()} onPointerMove={event=>event.stopPropagation()}>
    <div className="pact-panel">
      <header className="pact-header">
        <div className="pact-header-copy"><span className="pact-kicker"><FilePenLine size={17} aria-hidden="true"/> Pacto por los derechos humanos</span>
          <h2 id="pact-title">Tu compromiso <em>cuenta.</em></h2>
          <p>Un espacio para escribir a mano las acciones con las que construimos una comunidad más digna.</p></div>
        <button type="button" autoFocus className="pact-close" aria-label="Cerrar afiche de compromiso" onClick={dismiss}><X size={22}/></button>
      </header>
      <div className="pact-preview">
        {art?<PactArtwork ref={svg} art={art} url={url} code={code}/>:<div className="pact-placeholder"><FilePenLine size={48} strokeWidth={1.2}/><span>Preparando el afiche…</span></div>}
      </div>
      <footer className="pact-footer">
        <div className="pact-actions">
          <button type="button" disabled={!png} onClick={()=>save(png)}><Download size={18}/> Descargar PNG</button>
          <button type="button" disabled={!pdf} onClick={()=>save(pdf)}><FileText size={18}/> Descargar PDF</button>
          <button type="button" disabled={!printReady} onClick={()=>window.print()}><Printer size={18}/> Imprimir</button>
        </div>
        <div className="pact-details"><small>Carta horizontal · 11 × 8,5 pulgadas · 3300 × 2550 px</small>
          <span role="status">{error?<>{error} <button type="button" onClick={reset}>Reintentar</button></>:notice||(!png||!pdf||!printReady?'Preparando archivos de alta resolución…':'Listo para descargar o imprimir.')}</span>
        </div>
      </footer>
    </div>
    {imageUrl&&<img className="pact-print-image" src={imageUrl} alt="" aria-hidden="true" onLoad={()=>setPrintReady(true)}/>}
  </dialog>,document.body)
}
