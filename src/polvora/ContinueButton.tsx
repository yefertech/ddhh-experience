import { useEffect, useRef, useState } from 'react'
import type { AnimationEvent } from 'react'

type Phase='waiting'|'building'|'ready'
// Solo las animaciones de entrada. Los movimientos ambientales y las
// invitaciones que se repiten no deben impedir el avance.
const entranceNames=new Set(['pol-arrive','pol-trace','pol-light','pol-mascot-build'])

export function ContinueButton({opening,motion,pledge,onContinue}:{opening:boolean;motion:boolean;pledge:boolean;onContinue:()=>void}){
 const button=useRef<HTMLButtonElement>(null)
 const [phase,setPhase]=useState<Phase>('waiting')
 const actual:Phase=opening?'waiting':!motion?'ready':phase
 useEffect(()=>{
  if(opening)return
  if(!motion){setPhase('ready');return}
  if(phase!=='waiting')return
  let cancelled=false
  let timeout:number|undefined
  function begin(){if(cancelled)return;window.clearTimeout(timeout);setPhase('building')}
  // Esperar un fotograma para que el navegador registre las animaciones
  // de la escena recién montada (o revelada tras el telón de bienvenida).
  const frame=window.requestAnimationFrame(()=>{
   const content=button.current?.closest('main')?.querySelector('.pol-content')
   if(!content?.getAnimations){timeout=window.setTimeout(begin,1700);return}
   const entering=content.getAnimations({subtree:true}).filter(animation=>{
    const name=(animation as CSSAnimation).animationName
    return entranceNames.has(name)&&Number.isFinite(animation.effect?.getComputedTiming().endTime??Infinity)
   })
   if(!entering.length){timeout=window.setTimeout(begin,1700);return}
   const maxEnd=Math.max(...entering.map(a=>Number(a.effect?.getComputedTiming().endTime??0)))
   timeout=window.setTimeout(begin,Math.max(1800,maxEnd+250))
   void Promise.allSettled(entering.map(a=>a.finished)).then(begin)
  })
  return()=>{cancelled=true;window.cancelAnimationFrame(frame);window.clearTimeout(timeout)}
 },[opening,motion,phase])
 useEffect(()=>{
  if(actual!=='building')return
  // Respaldo si el navegador no emite animationend.
  const timeout=window.setTimeout(()=>setPhase('ready'),850)
  return()=>window.clearTimeout(timeout)
 },[actual])
 function finished(e:AnimationEvent<HTMLSpanElement>){
  if(e.target===e.currentTarget&&e.animationName==='pol-continue-label-in')setPhase('ready')
 }
 const label=pledge?'Crea tu tarjeta':'Continuar recorrido'
 return <button ref={button} type="button" className="pol-next pol-continue" data-phase={actual} data-kind={pledge?'card':'next'} disabled={actual!=='ready'} onClick={onContinue}>
  <svg className="pol-continue-shape" viewBox="0 0 220 44" preserveAspectRatio="none" aria-hidden="true" focusable="false">
   <rect className="pol-continue-fill" x="1" y="1" width="218" height="42" rx="21" fill="var(--pol-ink)"/>
   <rect className="pol-continue-outline" x="1" y="1" width="218" height="42" rx="21" pathLength="1" fill="none" stroke="var(--pol-ink)" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>
  </svg>
  <span className="pol-continue-label" onAnimationEnd={finished}>{label}</span>
  <svg className="pol-continue-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
   {pledge?<><path pathLength="1" d="M4 5H20Q22 5 22 7V17Q22 19 20 19H4Q2 19 2 17V7Q2 5 4 5Z"/><path pathLength="1" d="M2 10H22M6 15H10"/></>:<><path pathLength="1" d="M4 12H19"/><path pathLength="1" d="M12 5L19 12L12 19"/></>}
  </svg>
 </button>
}
