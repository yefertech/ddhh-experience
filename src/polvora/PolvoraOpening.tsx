import { useEffect, useRef } from 'react'
import type { CSSProperties, AnimationEvent } from 'react'
import './PolvoraOpening.css'

const bulbs=[[-22,40],[76,77],[174,98],[272,103],[370,94],[468,66],[566,28]]
const sparks=[[86,205,13],[445,174,19],[134,421,10],[425,383,14],[262,137,8]]
const star='M0 -18L4 -4L18 0L4 4L0 18L-4 4L-18 0L-4 -4Z'
const delay=(n:number)=>({'--light-delay':n+'ms'} as CSSProperties)

// Una noche que se construye con luz cálida, nunca con explosiones o destellos.
export function PolvoraOpening({onComplete}:{onComplete:()=>void}){
 const button=useRef<HTMLButtonElement>(null)
 useEffect(()=>{
  button.current?.focus({preventScroll:true})
  const timer=window.setTimeout(onComplete,3300)
  return()=>window.clearTimeout(timer)
 },[onComplete])
 function ended(e:AnimationEvent<HTMLDivElement>){
  if(e.target===e.currentTarget&&e.animationName==='pol-opening-paper')onComplete()
 }
 return <button ref={button} type="button" className="pol-opening" aria-label="Omitir animación de apertura" onClick={onComplete}>
  <div className="pol-opening-back" onAnimationEnd={ended} aria-hidden="true"/>
  <div className="pol-opening-night" aria-hidden="true">
   <div className="pol-opening-center">
    <svg className="pol-opening-art" viewBox="0 0 540 470" fill="none" aria-hidden="true">
     <defs><radialGradient id="pol-opening-glow"><stop stopColor="#ffd37a" stopOpacity=".38"/><stop offset="1" stopColor="#ffd37a" stopOpacity="0"/></radialGradient></defs>
     <circle className="pol-opening-halo" cx="270" cy="270" r="230" fill="url(#pol-opening-glow)"/>
     <path className="pol-opening-trace" pathLength="1" d="M-22 40Q270 167 566 28" stroke="#c9a06e" strokeWidth="2.5" strokeLinecap="round"/>
     {bulbs.map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}><g className="pol-opening-bulb" style={delay(270+i*90)}><path d="M0 0V13" stroke="#c9a06e" strokeWidth="2.5"/><circle cy="22" r="19" fill="#ffd37a" opacity=".12"/><circle cy="22" r="12" fill="#ffd37a" opacity=".24"/><circle cy="22" r="6.5" fill="#fff0b1"/></g></g>)}
     <g className="pol-opening-lantern" strokeLinecap="round" strokeLinejoin="round">
      <path className="pol-opening-trace pol-opening-handle" pathLength="1" d="M223 207V177Q223 127 270 127T317 177V207" stroke="#d4a46c" strokeWidth="8"/>
      <path className="pol-opening-lamp-fill" d="M207 226H333L320 353H220Z" fill="#ffd37a"/>
      <path className="pol-opening-trace pol-opening-outline" pathLength="1" d="M207 226H333L320 353H220ZM191 213H349M200 365H340" stroke="#efba67" strokeWidth="10"/>
      <path className="pol-opening-lamp-star" d="M270 248L280 273L307 276L286 293L293 321L270 305L247 321L254 293L233 276L260 273Z" fill="#fff4df"/>
      <path className="pol-opening-trace pol-opening-outline" pathLength="1" d="M229 232L237 349M311 232L303 349" stroke="#b97843" strokeWidth="3" opacity=".65"/>
     </g>
     {sparks.map(([x,y,r],i)=><g key={i} transform={'translate('+x+' '+y+') scale('+r/18+')'}><path className="pol-opening-bulb" style={delay(800+i*95)} d={star} fill="#ffd37a"/></g>)}
     <path className="pol-opening-trace pol-opening-ground" pathLength="1" d="M62 427Q168 390 270 428T478 415" stroke="#c9a06e" strokeWidth="2" opacity=".65"/>
    </svg>
    <div className="pol-opening-type"><span className="pol-opening-month">Diciembre en Gachetá</span><span className="pol-opening-title"><span>Celebra</span><strong>sin pólvora.</strong></span></div>
   </div>
   <span className="pol-opening-skip">Toca para continuar</span>
  </div>
 </button>
}
