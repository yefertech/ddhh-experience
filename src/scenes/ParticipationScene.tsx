import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, RefObject } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Right } from '../content/rights'
import { MAX_COMMITMENTS, emptyCommitment, getCommitmentSuggestions, randomCommitment, selectCommitmentRight, suggestions, toggleCommitmentSuggestion, type Commitment } from '../content/commitments'
import { GestureHint, PledgeSeal, PledgeSymbol, RandomSymbol } from './ParticipationArtwork'
import { DonCivico } from '../components/DonCivico'
import './ParticipationScene.css'

type Props = { heading:RefObject<HTMLHeadingElement|null>; value:Commitment; onChange:(value:Commitment)=>void; activeMotion:boolean; validationAttempt:number; orderedRights:readonly Right[] }
export function ParticipationScene({heading,value,onChange,activeMotion,validationAttempt,orderedRights}:Props) {
  const track=useRef<HTMLDivElement>(null)
  const suggestionGroup=useRef<HTMLDivElement>(null)
  const [explored,setExplored]=useState(false)
  const [randomVersion,setRandomVersion]=useState(0)
  const [hasTouchedSuggestion,setHasTouchedSuggestion]=useState(value.suggestionIds.length>0)
  const firstCenter=useRef(true)
  const right=orderedRights.find(item=>item.id===value.rightId)
  const selected=getCommitmentSuggestions(value)
  const options=value.rightId?suggestions[value.rightId]:[]
  const tint=right?.foreground ?? '#81513b'
  const missing=validationAttempt>0?(!right?'right':!selected.length?'commitment':null):null
  useEffect(()=>{
    if(!missing)return
    const target=missing==='right'?track.current?.querySelector<HTMLButtonElement>('.pledge-right'):suggestionGroup.current?.querySelector<HTMLButtonElement>('.pledge-chip')
    // Esperar al foco de navegación de App y guiar al primer control relevante.
    const frame=requestAnimationFrame(()=>{
      target?.focus({preventScroll:true})
      target?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
    })
    return ()=>cancelAnimationFrame(frame)
  },[validationAttempt,missing])

  useLayoutEffect(()=>{
    const el=track.current
    if(!el) return
    const selectedButton=el.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
    if(selectedButton) {
      const left=selectedButton.offsetLeft-(el.clientWidth-selectedButton.offsetWidth)/2
      // La propuesta se muestra centrada desde el primer fotograma.
      el.scrollTo({left,behavior:firstCenter.current||!activeMotion?'instant':'smooth'})
    }
    firstCenter.current=false
  },[value.rightId,activeMotion])

  useEffect(()=>{
    const el=track.current
    if(!el) return
    const scroll=(event:WheelEvent)=>{
      if(event.ctrlKey||event.metaKey||Math.abs(event.deltaX)>=Math.abs(event.deltaY)) return
      event.preventDefault()
      setExplored(true)
      el.scrollLeft+=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?el.clientWidth:1)
    }
    el.addEventListener('wheel',scroll,{passive:false})
    return ()=>el.removeEventListener('wheel',scroll)
  },[])

  function slide(direction:number) {
    setExplored(true)
    const el=track.current
    el?.scrollBy({left:direction*Math.max(90,el.clientWidth*.7),behavior:activeMotion?'smooth':'instant'})
  }
  function surprise() {
    setRandomVersion(v=>v+1)
    setExplored(true)
    setHasTouchedSuggestion(true)
    onChange(randomCommitment(value))
  }
  return <div className="pledge-experience" data-pledge-right={value.rightId??''} style={{'--pledge-tint':tint,'--pledge-light':right?.background??'#f5d9a9'} as CSSProperties}>
    <div className="pledge-intro">
      <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline pledge-headline" aria-label="El cambio también empieza contigo.">
        <span className="word-mask"><span style={{'--delay':'120ms'} as CSSProperties}>El cambio también</span></span>
        <span className="word-mask accent"><span style={{'--delay':'320ms'} as CSSProperties}>empieza contigo.</span></span>
      </h1>
      <p className="scene-description pledge-lead">Revisa o cambia tu derecho y tus compromisos.</p>
    </div>
    <div className="pledge-controls">
      <div className="pledge-label"><h2>Elige tu derecho</h2>{missing==='right'?<span key={validationAttempt} className="pledge-required-hint"><GestureHint tap/> Selecciona un derecho</span>:<span className="pledge-hint" data-explored={explored}>{!explored&&<GestureHint/>} Desliza y toca</span>}</div>
      <div className="pledge-carousel" data-required={missing==='right'} data-attempt={validationAttempt%2}>
        <button type="button" className="pledge-arrow" aria-label="Ver derechos anteriores" onClick={()=>slide(-1)}><ArrowLeft size={19}/></button>
        <div className="pledge-track" ref={track} role="group" aria-label="Elegir un derecho" aria-describedby={missing==='right'?'pledge-validation-message':undefined} onPointerDown={()=>setExplored(true)} onKeyDown={event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return
          const buttons=Array.from(track.current?.querySelectorAll('button')??[])
          const pos=buttons.indexOf(document.activeElement as HTMLButtonElement)
          if(pos<0)return
          event.preventDefault()
          const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:Math.max(0,Math.min(buttons.length-1,pos+(event.key==='ArrowRight'?1:-1)))
          buttons[next]?.focus()
        }}>
          {orderedRights.map(item=><button key={item.id} type="button" className="pledge-right" data-right={item.id} aria-label={item.title} aria-pressed={value.rightId===item.id} style={{'--token-bg':item.background,'--token-ink':item.foreground} as CSSProperties} onClick={()=>{setExplored(true);setHasTouchedSuggestion(false);onChange(selectCommitmentRight(value,item.id))}}>
            <span className="pledge-token-art"><PledgeSymbol name={item.motif}/><svg className="pledge-token-orbit" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="32" rx="30" ry="23" transform="rotate(-32 32 32)" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 4"/></svg></span>
            <span className="pledge-token-name">{item.short}</span>
          </button>)}
        </div>
        <button type="button" className="pledge-arrow" aria-label="Ver más derechos" onClick={()=>slide(1)}><ArrowRight size={19}/></button>
      </div>
      <div className="pledge-suggestions" ref={suggestionGroup} role="group" aria-label="Sugerencias de compromiso" aria-describedby={missing==='commitment'?'pledge-validation-message':undefined} data-required={missing==='commitment'} data-attempt={validationAttempt%2}>
        <div className="pledge-label"><h2>Compromisos <small>(1 a 3)</small></h2>{missing==='commitment'?<span key={validationAttempt} className="pledge-required-hint"><GestureHint tap/> Elige al menos uno</span>:right&&!hasTouchedSuggestion&&<span className="pledge-hint"><GestureHint tap/> Toca para sumar</span>}</div>
        {right?<div className="pledge-chips" key={right.id}>
          {options.map((option,i)=><button type="button" key={option.id} className="pledge-chip" data-suggestion={option.id} aria-pressed={value.suggestionIds.includes(option.id)} disabled={selected.length>=MAX_COMMITMENTS&&!value.suggestionIds.includes(option.id)} style={{'--pledge-delay':i*85+'ms'} as CSSProperties} onClick={()=>{setHasTouchedSuggestion(true);onChange(toggleCommitmentSuggestion(value,option.id))}}>
            <PledgeSymbol name={option.symbol}/><span>{option.label}</span><span className="pledge-chip-mark" aria-hidden="true">{value.suggestionIds.includes(option.id)?'✓':'+'}</span>
          </button>)}
        </div>:<p className="pledge-empty">Al elegir un derecho, encontrarás ideas para tu compromiso.</p>}
      </div>
      <button type="button" className="pledge-random" data-invite={randomVersion===0} onClick={surprise} aria-label="Elegir al azar" aria-describedby="pledge-random-description">
        <span className="pledge-random-medallion"><RandomSymbol version={randomVersion}/></span>
        <span className="pledge-random-copy"><span className="pledge-random-title">Elegir al azar</span><span id="pledge-random-description" className="pledge-random-sub">1 derecho · 3 compromisos</span></span>
        <svg className="pledge-random-arrow" viewBox="0 0 20 20" width="19" height="19" fill="none" aria-hidden="true"><path d="M15.8 7.5A6.2 6.2 0 1 0 16 12M16 3.5v4.4h-4.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
    </div>
    <div className="pledge-result">
      <div className="pledge-result-art" aria-hidden="true" key={right?.id??'empty'}>
        <PledgeSeal count={selected.length} color={tint}/>
        {right&&<div className="pledge-mascot"><DonCivico id={right.id} decorative priority/></div>}
      </div>
      <div className="pledge-result-copy" role="status" aria-live="polite" aria-atomic="true">
        <h2>Mi compromiso</h2>
        {right&&<p className="pledge-selected-right">{right.title}</p>}
        {selected.length?<ul className="pledge-lines">{selected.map(item=><li key={item.id} data-commitment-id={item.id}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10L8 15L17 5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>{item.text}</li>)}</ul>:<p className={'pledge-empty'+(missing?' pledge-validation-message':'')} id={missing?'pledge-validation-message':undefined} key={missing?validationAttempt:'empty'}>{missing==='right'?'Selecciona un derecho para continuar.':missing==='commitment'?'Selecciona al menos un compromiso para continuar.':right?'Elige al menos un compromiso.':'Tu elección aparecerá aquí.'}</p>}
      </div>
      <div className="pledge-note"><span>Elige entre 1 y 3 compromisos para tu tarjeta.</span>{value.rightId&&<button type="button" onClick={()=>{onChange(emptyCommitment);setHasTouchedSuggestion(false)}}>Borrar elección</button>}</div>
    </div>
  </div>
}
