import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Download, Printer, X, QrCode, ArrowUpRight } from 'lucide-react'
import { getDonCivico } from '../content/donCivico'
import { rights } from '../content/rights'
import { motifs } from '../scenes/ParticipationArtwork'
import { DISPLAY_FONT, BODY_FONT } from '../scenes/ClosingArtwork'
import { embedCharacter, loadCardFonts, cardFile, downloadCard } from '../scenes/shareCard'
import { configuredPrintUrl, validatePrintUrl, qrArtwork } from './printQrCode'
import './PrintQr.css'

const INK='#164638', GOLD='#F1D47A', PAPER='#FBF5E5', GREEN='#DDE9D6'
const WIDTH=2550,HEIGHT=3300
type Art={image:string;logos:[string,string]}
function T({x,y,size,children,weight=700,ink=INK,anchor='middle',display=false}:{x:number;y:number;size:number;children:string;weight?:number;ink?:string;anchor?:'middle'|'start'|'end';display?:boolean}){
  return <text data-card-text="true" x={x} y={y} fontSize={size} fontWeight={weight} fontFamily={display?DISPLAY_FONT:BODY_FONT} fill={ink} textAnchor={anchor}>{children}</text>
}
export default function PrintQr({activeMotion,onClose}:{activeMotion:boolean;onClose:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null),svg=useRef<SVGSVGElement>(null)
  const [url,setUrl]=useState(configuredPrintUrl)
  const [draft,setDraft]=useState('')
  const [art,setArt]=useState<Art|null>(null)
  const [file,setFile]=useState<File|null>(null)
  const [imageUrl,setImageUrl]=useState('')
  const [printReady,setPrintReady]=useState(false)
  const [error,setError]=useState('')
  const [retry,setRetry]=useState(0)
  const code=useMemo(()=>{try{return url?qrArtwork(url):null}catch{return null}},[url])
  const ready=Boolean(file&&imageUrl&&printReady)
  useEffect(()=>{
    const node=dialog.current
    if(node&&!node.open)node.showModal()
    return ()=>{if(node?.open)node.close()}
  },[])
  useEffect(()=>{
    let cancelled=false
    Promise.all([embedCharacter(getDonCivico('bienvenida').webp800),embedCharacter('assets/identidad/alcaldia.webp'),embedCharacter('assets/identidad/escuela.webp'),loadCardFonts()])
      .then(([image,alcaldia,escuela])=>{if(!cancelled)setArt({image,logos:[alcaldia,escuela]})})
      .catch(()=>{if(!cancelled)setError('No se pudieron cargar los recursos de la tarjeta.')})
    return ()=>{cancelled=true}
  },[retry])
  useEffect(()=>{
    let cancelled=false
    if(!art||!code||!svg.current)return
    cardFile(svg.current,{width:WIDTH,height:HEIGHT,filename:'DDHH-Gacheta-2026-QR-carta.png'})
      .then(result=>{if(!cancelled)setFile(result)})
      .catch(()=>{if(!cancelled)setError('No se pudo preparar la imagen para imprimir.')})
    return ()=>{cancelled=true}
  },[art,code,retry])
  useEffect(()=>{
    if(!file)return
    const src=URL.createObjectURL(file)
    setImageUrl(src)
    return ()=>URL.revokeObjectURL(src)
  },[file])
  const qrX=code?Math.round(425-code.size/2):0
  const qrY=code?Math.round(714-code.size/2):0
  return createPortal(<dialog ref={dialog} className="qr-dialog" data-motion={activeMotion?'on':'off'} aria-labelledby="qr-title" onCancel={event=>{event.preventDefault();onClose()}} onClick={event=>{if(event.target===event.currentTarget)onClose()}}>
    <div className="qr-panel">
      <button type="button" className="qr-close" aria-label="Cerrar tarjeta QR" onClick={onClose}><X size={22}/></button>
      <div className="qr-preview" aria-label="Vista previa de impresión">
        {art&&code&&url?<svg ref={svg} className="qr-sheet" xmlns="http://www.w3.org/2000/svg" width="850" height="1100" viewBox="0 0 850 1100" role="img" aria-label="Afiche tamaño carta de Derechos Humanos con código QR">
          <rect width="850" height="1100" fill="#fff"/>
          <rect x="32" y="32" width="786" height="1036" rx="28" fill={PAPER}/>
          <g className="qr-paper-shapes">
            <path d="M32 60Q32 32 60 32H790Q818 32 818 60V274Q625 232 425 271T32 254Z" fill={GREEN}/>
            <circle cx="425" cy="379" r="151" fill={GOLD}/>
            <path d="M32 468Q230 426 425 474T818 466V943Q600 980 425 951T32 968Z" fill={GREEN}/>
            <path d="M32 962Q220 926 425 963T818 950V1040Q818 1068 790 1068H60Q32 1068 32 1040Z" fill="#fff"/>
          </g>
          <g fill="none" stroke={INK} opacity=".11" aria-hidden="true">
            {rights.map((right,i)=><g key={right.id} transform={'translate('+(i%2?752:98)+' '+(298+Math.floor(i/2)*111)+') rotate('+((i%3-1)*18)+') scale(2.2)'}><circle r="22" strokeWidth=".7" strokeDasharray="2 4"/><path d={motifs[right.motif]??motifs.star} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></g>)}
          </g>
          <g className="qr-sheet-heading">
            <T x={425} y={77} size={19} weight={800}>GACHETÁ · 10 DE DICIEMBRE DE 2026</T>
            <T x={425} y={103} size={19} weight={650}>Día Internacional de los Derechos Humanos</T>
            <T x={425} y={171} size={58} display>Diferentes historias.</T>
            <T x={425} y={231} size={58} display>Los mismos derechos.</T>
          </g>
          <g className="qr-orbits" fill="none" stroke={INK} aria-hidden="true">
            {[0,1,2].map(i=><ellipse key={i} cx="425" cy="379" rx={199+i*13} ry={112+i*10} transform={'rotate('+(-25+i*25)+' 425 379)'} strokeWidth="1.3" opacity=".35" strokeDasharray={i===1?'3 6':undefined}/>)}
            {[[-1,195,330],[1,658,423],[1,629,284]].map(([sign,x,y],i)=><path key={i} d="M0 -13L3 -3L13 0L3 3L0 13L-3 3L-13 0L-3 -3Z" transform={'translate('+x+' '+y+') rotate('+sign*12+')'} fill={INK} stroke="none" opacity=".7"/>)}
          </g>
          <g className="qr-family"><image href={art.image} x="171" y="248" width="508" height="263" preserveAspectRatio="xMidYMid meet"/></g>
          <g className="qr-invitation">
            <T x={425} y={524} size={39} display>¡Escanea y vive la experiencia!</T>
            <T x={425} y={551} size={20} weight={650}>Descubre tus derechos junto a Don Cívico.</T>
          </g>
          <g className="qr-code-frame">
            <rect x={qrX-12} y={qrY-12} width={code.size+24} height={code.size+24} rx="20" fill="#fff" stroke={INK} strokeWidth="2"/>
            <path d={'M'+(qrX-24)+' '+(qrY+30)+'v-54h54 M'+(qrX+code.size-30)+' '+(qrY-24)+'h54v54 M'+(qrX-24)+' '+(qrY+code.size-30)+'v54h54 M'+(qrX+code.size-30)+' '+(qrY+code.size+24)+'h54v-54'} fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            <g data-qr-url={url} data-qr-modules={code.modules} data-qr-cell={code.cell} transform={'translate('+qrX+' '+qrY+')'} shapeRendering="crispEdges">
              <rect width={code.size} height={code.size} fill="#fff"/>
              <path data-qr-matrix="true" d={code.path} fill="#111"/>
            </g>
          </g>
          <g className="qr-sheet-footer">
            <T x={425} y={885} size={23} weight={750}>Abre la cámara de tu celular y apunta al código.</T>
            <T x={425} y={916} size={20} weight={650}>Elige un compromiso y crea tu propia tarjeta.</T>
            <T x={425} y={951} size={26} weight={800}>#DDHHGacheta</T>
            <image href={art.logos[0]} x="134" y="974" width="250" height="79" preserveAspectRatio="xMidYMid meet"/>
            <image href={art.logos[1]} x="466" y="974" width="250" height="79" preserveAspectRatio="xMidYMid meet"/>
          </g>
        </svg>:<div className="qr-placeholder"><QrCode size={76} strokeWidth={1}/><span>{url?'Preparando la pieza gráfica…':'Configura el enlace público'}</span></div>}
      </div>
      <div className="qr-copy">
        <QrCode className="qr-copy-icon" size={32} strokeWidth={1.5} aria-hidden="true"/>
        <h2 id="qr-title">Los derechos<br/> nos <em>conectan.</em></h2>
        <p>Invita a más personas a vivir esta experiencia. Imprime la pieza y compártela en los espacios de nuestra comunidad.</p>
        {!url&&<form className="qr-url-form" onSubmit={event=>{event.preventDefault();const publicUrl=validatePrintUrl(draft);if(publicUrl){setError('');setUrl(publicUrl)}else setError('Ingresa una dirección pública HTTPS válida.')}}>
          <label htmlFor="qr-public-url">Enlace público de la experiencia</label>
          <input id="qr-public-url" type="url" placeholder="https://…" value={draft} onChange={event=>setDraft(event.target.value)} required/>
          <button type="submit">Generar QR <ArrowUpRight size={16}/></button>
        </form>}
        {url&&<a className="qr-destination" href={url} target="_blank" rel="noopener noreferrer">{url}<ArrowUpRight size={15}/></a>}
        <div className="qr-actions">
          <button type="button" disabled={!file} onClick={()=>{if(file)downloadCard(file)}}><Download size={19}/> Descargar PNG</button>
          <button type="button" disabled={!ready} onClick={()=>window.print()}><Printer size={19}/> Imprimir</button>
        </div>
        <small>Carta vertical · 8,5 × 11 pulgadas · 2550 × 3300 px</small>
        <div className="qr-status" role="status">{error?<>{error} <button type="button" onClick={()=>{setError('');setRetry(n=>n+1)}}>Reintentar</button></>:url&&!code?'No se pudo generar el código QR.':url&&!ready?'Preparando imagen de alta resolución…':ready?'Lista para imprimir.':''}</div>
      </div>
    </div>
    {imageUrl&&<img className="qr-print-image" src={imageUrl} alt="Tarjeta QR para imprimir" onLoad={()=>setPrintReady(true)}/>}
  </dialog>,document.body)
}
