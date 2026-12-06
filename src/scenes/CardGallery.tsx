import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { Check, X, Shuffle, LayoutGrid } from 'lucide-react'
import { CARD_STYLES, CARD_STYLE_LABELS, type CardStyle } from './ClosingArtwork'
import './CardGallery.css'

type Props={
  current:CardStyle
  thumbnails:Partial<Record<CardStyle,string>>
  activeMotion:boolean
  onClose:()=>void
  onSelect:(style:CardStyle)=>void
}
const subtitles:Record<CardStyle,string>={
  editorial:'Clásico y equilibrado',poster:'Color y contraste',collage:'Papel y recortes',
  manifesto:'Una voz con fuerza',constellation:'Un universo de derechos',
  roots:'Nuestra tierra',postcard:'Un mensaje cercano',mosaic:'Piezas que nos unen',
  ribbon:'Historias entrelazadas',cover:'Espíritu editorial',
}

// El diálogo solo presenta miniaturas de las tarjetas ya rasterizadas.
// No monta otra colección SVG ni modifica el estado de los compromisos.
export function CardGallery({current,thumbnails,activeMotion,onClose,onSelect}:Props){
  const dialog=useRef<HTMLDialogElement>(null)
  const closeButton=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    const node=dialog.current
    if(!node)return
    if(!node.open)node.showModal()
    closeButton.current?.focus({preventScroll:true})
    return()=>{if(node.open)node.close()}
  },[])
  function dismiss(){dialog.current?.close();onClose()}
  function choose(variant:CardStyle){dialog.current?.close();onSelect(variant)}
  function surprise(){
    const choices=CARD_STYLES.filter(variant=>variant!==current)
    choose(choices[Math.floor(Math.random()*choices.length)]??choices[0])
  }
  return createPortal(
    <dialog ref={dialog} className="style-gallery" data-motion={activeMotion?'on':'off'} aria-labelledby="style-gallery-title" aria-describedby="style-gallery-description"
      onCancel={event=>{event.preventDefault();dismiss()}}
      onClick={event=>{event.stopPropagation();if(event.target===event.currentTarget)dismiss()}}
      onPointerDown={event=>event.stopPropagation()} onPointerUp={event=>event.stopPropagation()} onPointerMove={event=>event.stopPropagation()}
      onKeyDown={event=>event.stopPropagation()}>
      <div className="style-gallery-panel">
        <header className="style-gallery-header">
          <div>
            <h2 id="style-gallery-title">Encuentra tu <span>estilo.</span></h2>
            <p id="style-gallery-description">Elige cómo quieres compartir tu mensaje.</p>
          </div>
          <button ref={closeButton} className="style-gallery-close" type="button" aria-label="Cerrar galería de diseños" onClick={dismiss}><X size={22}/></button>
        </header>
        <div className="style-gallery-scroll">
          <div className="style-gallery-grid" aria-label="Colección de diez diseños">
            {CARD_STYLES.map((variant,index)=>
              <button key={variant} className="style-gallery-option" type="button" data-variant={variant} aria-label={'Ver diseño '+CARD_STYLE_LABELS[variant]} aria-pressed={current===variant}
                style={{'--gallery-order':index} as CSSProperties} onClick={()=>choose(variant)}>
                <span className="style-gallery-art">
                  {thumbnails[variant]?<img src={thumbnails[variant]} width={240} height={300} alt="" decoding="async"/>:
                    <span className="style-gallery-placeholder" aria-hidden="true"><LayoutGrid size={22}/><span>Preparando…</span></span>}
                  {current===variant&&<span className="style-gallery-selected" aria-hidden="true"><Check size={14} strokeWidth={2.5}/></span>}
                </span>
                <span className="style-gallery-name">{CARD_STYLE_LABELS[variant]}</span>
                <span className="style-gallery-subtitle">{subtitles[variant]}</span>
              </button>)}
          </div>
        </div>
        <footer className="style-gallery-footer">
          <span className="style-gallery-note">Diez formas de compartir los mismos derechos.</span>
          <button type="button" className="style-gallery-surprise" onClick={surprise}><Shuffle size={18} aria-hidden="true"/> Sorpréndeme</button>
        </footer>
      </div>
    </dialog>,document.body)
}
