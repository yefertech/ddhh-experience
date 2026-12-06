import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { ArrowRight, Download, Share2, Copy, Pencil, MessageCircle, Instagram, Facebook } from 'lucide-react'
import { rights } from '../content/rights'
import { getDonCivico } from '../content/donCivico'
import { getCommitmentSuggestions, type Commitment } from '../content/commitments'
import { CardIcon, ClosingMotif, ShareCard, HASHTAG } from './ClosingArtwork'
import { cardFile, downloadCard, embedCharacter, publicExperienceUrl, shareMessage } from './shareCard'
import './ClosingScene.css'

type Props={heading:RefObject<HTMLHeadingElement|null>;value:Commitment;signature:string|null;onSignature:(name:string|null)=>void}
type Network='WhatsApp'|'Facebook'|'Instagram'
export function ClosingScene({heading,value,signature,onSignature}:Props){
  const [draft,setDraft]=useState(signature??'')
  const [image,setImage]=useState('')
  const [file,setFile]=useState<File|null>(null)
  const [error,setError]=useState('')
  const [notice,setNotice]=useState('')
  const [network,setNetwork]=useState<Network|null>(null)
  const [retry,setRetry]=useState(0)
  const svg=useRef<SVGSVGElement>(null)
  const choices=getCommitmentSuggestions(value)
  const right=choices.length?rights.find(r=>r.id===value.rightId):undefined
  const actions=choices.map(item=>item.text)
  const asset=getDonCivico(right?.id??'bienvenida')
  const caption=shareMessage(right?.title,actions)
  const publicUrl=publicExperienceUrl()
  const revealed=signature!==null

  useEffect(()=>{
    let cancelled=false
    if(!revealed)return
    embedCharacter(asset.webp800).then(src=>{if(!cancelled)setImage(src)}).catch(()=>{if(!cancelled)setError('No se pudo cargar el personaje. Intenta nuevamente.')})
    return ()=>{cancelled=true}
  },[revealed,asset.webp800,retry])
  useEffect(()=>{
    let cancelled=false
    if(!revealed||!image||!svg.current)return
    cardFile(svg.current).then(result=>{if(!cancelled)setFile(result)}).catch(()=>{if(!cancelled)setError('No se pudo preparar el PNG. Intenta nuevamente.')})
    return ()=>{cancelled=true}
  },[revealed,image,signature,retry])
  useEffect(()=>{
    if(revealed)heading.current?.focus({preventScroll:true})
  },[revealed,heading])

  function confirm(name:string){
    setError('');setNotice('');setNetwork(null);setFile(null);setImage('')
    onSignature(Array.from(name.trim().replace(/\s+/g,' ')).slice(0,32).join(''))
  }
  function edit(){
    setDraft(signature??'');setFile(null);setImage('');setNetwork(null);setNotice('');setError('')
    onSignature(null)
  }
  async function nativeShare(){
    if(!file)return
    try{
      if(navigator.share&&navigator.canShare?.({files:[file]})){
        await navigator.share({files:[file],title:'DDHH Gachetá',text:caption+' '+publicUrl})
      }else{
        setNotice('Tu navegador no admite compartir imágenes directamente. Descarga la tarjeta y usa una de las redes.')
      }
    }catch(e){
      if(!(e instanceof DOMException&&e.name==='AbortError'))setNotice('No fue posible abrir el menú de compartir. Puedes descargar la tarjeta.')
    }
  }
  async function copyCaption(){
    try{await navigator.clipboard.writeText(caption+' '+publicUrl);setNotice('Mensaje copiado.')}
    catch{setNotice('No se pudo copiar automáticamente. Selecciona el texto del mensaje.')}
  }
  function chooseNetwork(target:Network){
    setNetwork(target);setNotice('')
  }
  const link=network==='WhatsApp'?'https://wa.me/?text='+encodeURIComponent(caption+' '+publicUrl):network==='Facebook'?'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(publicUrl):'https://www.instagram.com/'
  return <div className={'closing-experience '+(revealed?'closing-revealed':'closing-question')} data-card-ready={Boolean(file)}>
    {!revealed?<div className="closing-name">
      <CardIcon/>
      <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline closing-name-title"><span className="word-mask"><span>Lleva este mensaje</span></span><span className="word-mask accent"><span>contigo.</span></span></h1>
      <p>Esta tarjeta es tuya. ¿Cómo quieres firmarla?</p>
      <form onSubmit={event=>{event.preventDefault();confirm(draft)}}>
        <label htmlFor="signature">Tu nombre o apodo</label>
        <div className="closing-sign-input"><input id="signature" autoComplete="off" maxLength={32} value={draft} onChange={event=>setDraft(event.target.value)} placeholder="Escribe aquí" /><button type="submit" aria-label="Revelar mi tarjeta"><ArrowRight size={24}/></button></div>
        <button type="button" className="closing-skip" onClick={()=>confirm('')}>Continuar sin nombre</button>
      </form>
      <small>Solo se usa en tu tarjeta. No guardamos ni enviamos tu nombre.</small>
    </div>:<>
      <div className="closing-preview"><div className="closing-paper"><ShareCard svgRef={svg} right={right} name={signature} actions={actions} image={image}/></div></div>
      <div className="closing-copy">
        <ClosingMotif right={right}/>
        <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline closing-title"><span className="word-mask"><span>Lleva este mensaje</span></span><span className="word-mask accent"><span>contigo.</span></span></h1>
        <p className="closing-lead">{signature?signature+', tu mensaje puede inspirar a otros.':'Un mensaje de Gachetá para compartir con el mundo.'}</p>
        <div className="closing-actions">
          <button type="button" className="closing-primary" disabled={!file} onClick={()=>{if(file)downloadCard(file)}}><Download size={18}/> Descargar PNG</button>
          <button type="button" className="closing-secondary" disabled={!file} onClick={nativeShare}><Share2 size={18}/> Compartir tarjeta</button>
        </div>
        <div className="closing-socials" aria-label="Compartir en redes sociales">
          <button type="button" aria-pressed={network==='WhatsApp'} onClick={()=>chooseNetwork('WhatsApp')}><MessageCircle size={20}/> WhatsApp</button>
          <button type="button" aria-pressed={network==='Facebook'} onClick={()=>chooseNetwork('Facebook')}><Facebook size={20}/> Facebook</button>
          <button type="button" aria-pressed={network==='Instagram'} onClick={()=>chooseNetwork('Instagram')}><Instagram size={20}/> Instagram</button>
        </div>
        {network?<div className="closing-network" role="region" aria-label={'Compartir en '+network}>
          <p>{network==='WhatsApp'?'Comparte la imagen desde el menú del dispositivo o abre WhatsApp con el mensaje.':network==='Facebook'?'Descarga la tarjeta y copia el mensaje para publicarlos; también puedes compartir el enlace.':'Descarga la tarjeta, copia el mensaje y súbelos a una publicación o historia.'}</p>
          <div><button type="button" onClick={copyCaption}><Copy size={14}/> Copiar texto</button><a href={link} target="_blank" rel="noopener noreferrer">Abrir {network}</a><button type="button" onClick={()=>setNetwork(null)}>Cerrar</button></div>
          <textarea aria-label="Mensaje para compartir" readOnly value={caption+' '+publicUrl} rows={2} onFocus={e=>e.target.select()}/>
        </div>:<div className="closing-meta"><span>{HASHTAG}</span><button type="button" onClick={edit}><Pencil size={14}/> Cambiar nombre</button><button type="button" onClick={copyCaption}><Copy size={14}/> Copiar texto</button></div>}
        <div className="closing-status" role="status">{error?<>{error} <button type="button" onClick={()=>{setError('');setRetry(v=>v+1)}}>Reintentar</button></>:notice||(!file?'Preparando tu imagen…':'PNG · 1080 × 1350')}</div>
      </div>
    </>}
  </div>
}
