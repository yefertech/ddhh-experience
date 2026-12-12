import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import { Check, Shuffle, ArrowRight, CreditCard, Pencil } from 'lucide-react'
import { commitments } from './content'

const labels=['Sin pólvora','Infancia','Animales','Convivencia','Celebrar','Auxilio']
const tones=['#9f493b','#a46d2d','#37735b','#546487','#946c32','#9f493b']
const motifs=[
 'M5 5L19 19M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18ZM10 14l5-5M10 9l5 5',
 'M12 21S3 15 3 9a4.5 4.5 0 0 1 9-1a4.5 4.5 0 0 1 9 1c0 6-9 12-9 12Z',
 'M12 10c-3 0-7 4-7 7s4 4 7 2c3 2 7 1 7-2s-4-7-7-7ZM5 10a2 3 0 1 0 0-6a2 3 0 0 0 0 6ZM19 10a2 3 0 1 0 0-6a2 3 0 0 0 0 6ZM10 7a2 3 0 1 0 0-6a2 3 0 0 0 0 6ZM14 7a2 3 0 1 0 0-6a2 3 0 0 0 0 6Z',
 'M3 11h4l3-7 4 16 3-9h4M3 21h18',
 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z',
 'M3 7h18v14H3ZM8 7V3h8v4M12 10v8M8 14h8'
]
export function PledgeSymbol({id}:{id:number}){return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={motifs[id]}/></svg>}
export function PledgeBoard({selected,onToggle,onShuffle,attempt}:{selected:number[];onToggle:(n:number)=>void;onShuffle:()=>void;attempt:number}){
 const [flash,setFlash]=useState(0)
 useEffect(()=>{if(!flash)return;const t=window.setTimeout(()=>setFlash(0),700);return()=>clearTimeout(t)},[flash])
 return <div className="pol-pledge-board" data-attempt={attempt} data-shuffling={flash>0}>
  <div className="pol-choices-heading"><strong>Pequeñas acciones, grandes cuidados.</strong><span aria-live="polite">{selected.length}/3 elegidos</span></div>
  <div className="pol-choices">{commitments.map((item,i)=><button key={item} type="button" style={{'--pledge-tone':tones[i],'--delay':i*70+'ms'} as CSSProperties} aria-pressed={selected.includes(i)} aria-label={item} onClick={()=>onToggle(i)}>
   <span className="pol-choice-icon"><PledgeSymbol id={i}/></span><span className="pol-choice-text"><strong>{labels[i]}</strong><small>{item}</small></span><span className="pol-choice-state">{selected.includes(i)?<Check size={16}/>:<span>+</span>}</span>
  </button>)}</div>
  <button className="pol-random" type="button" onClick={()=>{onShuffle();setFlash(v=>v+1)}}><span className="pol-random-icon"><Shuffle size={22}/></span><span><strong>Déjalo al azar</strong><small>Elige tres compromisos</small></span><ArrowRight size={18}/></button>
 </div>
}
export function CommitmentVisual({selected}:{selected:number[]}){
 return <div className="pol-commit-visual" aria-hidden="true">
  <svg className="pol-commit-lines" viewBox="0 0 420 420" fill="none">
   <circle cx="210" cy="210" r="139" stroke="#a46d2d" opacity=".16" strokeDasharray="2 8"/>
   <path className="pol-draw" pathLength="1" d="M42 210Q42 42 210 42T378 210T210 378T42 210" stroke="#8c4b2e" strokeWidth="1.6" opacity=".45"/>
   {[0,1,2].map(i=><path key={i} className="pol-draw" pathLength="1" d={'M210 210L'+[210,333,87][i]+' '+[69,285,285][i]} stroke="#8c4b2e" strokeWidth="1.5" opacity=".4"/>)}
   <path d="M210 252C177 228 152 208 152 179C152 145 193 138 210 166C227 138 268 145 268 179C268 208 243 228 210 252Z" fill="#8c4b2e" opacity=".13"/>
   <path className="pol-draw" pathLength="1" d="M187 204L204 221L234 185" stroke="#8c4b2e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
   {[0,1,2,3].map((i)=><path key={i} d="M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z" fill="#a46d2d" opacity=".6" transform={'translate('+[65,354,58,360][i]+' '+[70,85,350,343][i]+')'}/>)}
  </svg>
  <span className="pol-commit-center">Mi compromiso</span>
  {[0,1,2].map((slot)=><div className={'pol-commit-orbit pol-commit-orbit--'+slot} key={slot}>{selected[slot]!==undefined?<div className="pol-commit-token" key={selected[slot]} style={{'--pledge-tone':tones[selected[slot]]} as CSSProperties}><PledgeSymbol id={selected[slot]}/><strong>{labels[selected[slot]]}</strong></div>:<span className="pol-commit-empty">+</span>}</div>)}
 </div>
}
export function SignaturePrompt({initial,onConfirm,onBack}:{initial:string;onConfirm:(s:string)=>void;onBack:()=>void}){
 const [draft,setDraft]=useState(initial)
 const input=useRef<HTMLInputElement>(null)
 const heading=useRef<HTMLHeadingElement>(null)
 useEffect(()=>{heading.current?.focus({preventScroll:true})},[])
 function submit(e:FormEvent){e.preventDefault();onConfirm(draft.trim().replace(/\s+/g,' '))}
 return <div className="pol-signature">
  <svg className="pol-signature-art" viewBox="0 0 260 180" fill="none" aria-hidden="true">
   <g transform="rotate(-9 110 86)"><rect x="51" y="30" width="124" height="132" rx="7" fill="#b2cdbb" stroke="#244d40" strokeWidth="2"/></g>
   <g transform="rotate(7 145 86)"><rect x="85" y="17" width="124" height="138" rx="7" fill="#fff4df" stroke="#bd9566" strokeWidth="2"/><path className="pol-draw" pathLength="1" d="M111 60h72M111 85h72M111 110h45" stroke="#8c4b2e" strokeWidth="3" strokeLinecap="round"/><path d="M145 29l4 13 13 4-13 4-4 13-4-13-13-4 13-4Z" fill="#ffd37a"/></g>
   <path className="pol-draw" pathLength="1" d="M25 148Q70 116 113 144T239 116" stroke="#ffd37a" strokeWidth="2" strokeLinecap="round"/>
  </svg>
  <h1 ref={heading} tabIndex={-1}>Ponle tu firma <em>a este compromiso.</em></h1>
  <p>Escribe tu nombre o apodo, o participa de forma anónima.</p>
  <form onSubmit={submit}><label htmlFor="pol-signature-name"><Pencil size={17}/> Tu nombre o apodo</label><input ref={input} id="pol-signature-name" maxLength={32} value={draft} onChange={e=>setDraft(e.target.value)} placeholder="¿Cómo quieres aparecer?" autoComplete="off"/><button className="pol-next" type="submit" disabled={!draft.trim()}><CreditCard size={20}/> Revelar mi tarjeta</button><button className="pol-anonymous" type="button" onClick={()=>onConfirm('')}>Continuar sin nombre <ArrowRight size={17}/></button></form>
  <button className="pol-anonymous" onClick={onBack}>Cambiar mis compromisos</button><small>Tu nombre se guarda solo en este navegador. No se envía a un servidor.</small>
 </div>
}
