import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, Check, Pause, Play, RotateCcw, CreditCard, Share2 } from 'lucide-react'
import { AmbientField } from '../artwork/AmbientField'
import { scenes, commitments } from './content'
import { Artwork, imagePath } from './Artwork'
import { PledgeBoard, CommitmentVisual, SignaturePrompt } from './Participation'
import { readLocal, writeLocal, readJSON, writeJSON } from '../experience/localPreferences'
import { CardGallery } from './CardGallery'
import { SocialCarousel } from './SocialCarousel'
import { PolvoraOpening } from './PolvoraOpening'
import './Polvora.css'

const KEY='narrux:polvora:'
function randomChoices(previous:number[]=[]){const ids=[...commitments.keys()];for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}const result=ids.slice(0,3);if(previous.length===3&&result.every(n=>previous.includes(n)))result[2]=ids[3];return result}
function savedChoices(){const value=readJSON(KEY+'commitments:v1');return Array.isArray(value)&&value.length<=3&&value.every(n=>Number.isInteger(n)&&n>=0&&n<commitments.length)&&new Set(value).size===value.length?value as number[]:randomChoices()}
export function Polvora(){
  const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[visible,setVisible]=useState(!document.hidden)
  const [selected,setSelected]=useState<number[]>(savedChoices),[name,setName]=useState<string|null>(()=>readLocal(KEY+'signature:v1')),[notice,setNotice]=useState(''),[attempt,setAttempt]=useState(0)
  const [draftName,setDraftName]=useState(''),[celebration,setCelebration]=useState(false)
  useEffect(()=>writeJSON(KEY+'commitments:v1',selected),[selected])
  useEffect(()=>{if(!celebration)return;const t=window.setTimeout(()=>setCelebration(false),1250);return()=>clearTimeout(t)},[celebration])
  const [opening,setOpening]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches)
  const finishOpening=useCallback(()=>setOpening(false),[])
  useEffect(()=>{if(reduced||!visible)finishOpening()},[reduced,visible,finishOpening])
  const [socialOpen,setSocialOpen]=useState(false)
  const socialTrigger=useRef<HTMLButtonElement>(null)
  const touch=useRef<{x:number;y:number}|null>(null),heading=useRef<HTMLHeadingElement>(null),stage=useRef<HTMLElement>(null)
  const wheel=useRef({sum:0,last:0,lockUntil:0})
  const scene=scenes[index],last=index===scenes.length-1,pledge=scene.id==='pledge',motion=!paused&&!reduced&&visible
  const move=useCallback((n:number)=>{if(opening||n<0||n>=scenes.length)return;if(n===scenes.length-1&&!selected.length){setNotice('Selecciona al menos un compromiso.');setAttempt(v=>v+1);setIndex(7);return}setNotice('');setAttempt(0);setIndex(n)},[selected.length,opening])
  function confirmSignature(value:string){const clean=Array.from(value.trim()).slice(0,32).join('');setName(clean);writeLocal(KEY+'signature:v1',clean);setCelebration(motion);setNotice('')}
  function editSignature(){setDraftName(name??'');setName(null);writeLocal(KEY+'signature:v1',null)}
  useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setReduced(m.matches),vis=()=>setVisible(!document.hidden);m.addEventListener('change',change);document.addEventListener('visibilitychange',vis);return()=>{m.removeEventListener('change',change);document.removeEventListener('visibilitychange',vis)}},[])
  useEffect(()=>{if(opening)return;heading.current?.focus({preventScroll:true});window.scrollTo(0,0);const next=scenes[index+1];if(next&&next.id!=='pledge'&&next.id!=='risk'&&next.id!=='closing'){const i=new Image();i.src=imagePath(next.image)}},[index,opening])
  useEffect(()=>{if(last&&name!==null)heading.current?.focus({preventScroll:true})},[last,name])
  // Safari/Chrome móviles pueden reducir solo el viewport visual al abrir
  // el teclado. No se bloquea el zoom ni se altera el viewport al ampliarlo.
  useLayoutEffect(()=>{
    const node=stage.current,viewport=window.visualViewport
    if(!node||!viewport)return
    function sync(){
      const editing=document.activeElement instanceof HTMLInputElement
      if(editing&&Math.abs(viewport!.scale-1)<.02&&viewport!.height<window.innerHeight-40)node!.style.setProperty('--pol-keyboard-height',viewport!.height+'px')
      else node!.style.removeProperty('--pol-keyboard-height')
    }
    viewport.addEventListener('resize',sync);window.addEventListener('focusin',sync);window.addEventListener('focusout',sync);sync()
    return()=>{viewport.removeEventListener('resize',sync);window.removeEventListener('focusin',sync);window.removeEventListener('focusout',sync);node.style.removeProperty('--pol-keyboard-height')}
  },[])
  // Misma lógica de navegación por rueda que Derechos Humanos: una escena
  // por gesto, sin capturar el scroll de pantallas pequeñas ni del catálogo.
  useLayoutEffect(()=>{
    const node=stage.current;if(!node)return
    function onWheel(e:WheelEvent){
      if(opening){if(!e.ctrlKey&&!e.metaKey)e.preventDefault();return}
      if(last||document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
      if(e.target instanceof Element&&e.target.closest('.pol-gallery,.pol-signature,input,textarea,select,[contenteditable]'))return
      if(document.documentElement.scrollHeight>window.innerHeight+3)return
      e.preventDefault()
      const now=performance.now(),state=wheel.current
      if(now-state.last>180)state.sum=0
      state.last=now
      if(now<state.lockUntil){state.sum=0;return}
      const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?window.innerHeight:1)
      if(Math.sign(delta)!==Math.sign(state.sum))state.sum=0
      state.sum+=delta
      if(Math.abs(state.sum)<65)return
      const next=index+(state.sum>0?1:-1);state.sum=0
      if(next>=0&&next<scenes.length){state.lockUntil=now+850;move(next)}
    }
    node.addEventListener('wheel',onWheel,{passive:false});return()=>node.removeEventListener('wheel',onWheel)
  },[index,last,move,opening])
  useEffect(()=>{
    function onKey(e:globalThis.KeyboardEvent){
      if(opening){if(e.key==='Escape'){e.preventDefault();finishOpening()}return}
      if(last||document.querySelector('dialog[open]')||e.defaultPrevented||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
      if(e.target instanceof Element&&e.target.closest('button,a,input,textarea,select,[contenteditable],.pol-gallery'))return
      const step=['ArrowDown','ArrowRight','PageDown'].includes(e.key)?1:['ArrowUp','ArrowLeft','PageUp'].includes(e.key)?-1:0
      if(step&&index+step>=0&&index+step<scenes.length){e.preventDefault();move(index+step)}
    }
    window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)
  },[index,last,move,opening,finishOpening])
  function toggle(n:number){if(!selected.includes(n)&&selected.length===3){setNotice('Puedes elegir hasta tres. Quita uno para seleccionar otro.');setAttempt(v=>v+1);return}setNotice('');setAttempt(0);setSelected(old=>old.includes(n)?old.filter(x=>x!==n):[...old,n])}
  function shuffle(){setSelected(randomChoices(selected));setNotice('');setAttempt(0)}
  return <main ref={stage} className="polvora" data-motion={motion&&!socialOpen&&!opening?'on':'off'} data-opening={opening} data-pol-scene={scene.id} style={{'--pol-bg':scene.color,'--pol-ink':scene.ink,'--pol-accent':scene.highlight} as CSSProperties}
    onTouchStart={e=>{touch.current=null;if(socialOpen||opening)return;if(document.documentElement.scrollHeight>window.innerHeight+3)return;if((e.target as Element).closest('button,input,a,.pol-gallery,.pol-signature,.pol-pledge-board'))return;touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}}
    onTouchCancel={()=>{touch.current=null}}
    onTouchEnd={e=>{if(!touch.current)return;const dy=e.changedTouches[0].clientY-touch.current.y,dx=e.changedTouches[0].clientX-touch.current.x;touch.current=null;if(Math.abs(dy)>80&&Math.abs(dy)>Math.abs(dx)*1.5){if(!last){if(dy<0)move(index+1);else move(index-1)}}}}>
    <AmbientField/>
    <header className="pol-header" inert={opening}><a href="/" aria-label="Volver a las experiencias"><ArrowLeft/></a><span>Gachetá <b>·</b> Cultura ciudadana</span><div className="pol-header-actions"><button ref={socialTrigger} type="button" aria-label="Compartir campaña" aria-haspopup="dialog" aria-expanded={socialOpen} onClick={()=>setSocialOpen(true)}><Share2/></button><button disabled={reduced} aria-label={paused?'Activar animaciones':'Pausar animaciones'} onClick={()=>setPaused(v=>!v)}>{paused||reduced?<Play/>:<Pause/>}</button></div></header>
    <section className={'pol-content '+(pledge?'pol-pledge':last?'pol-final':'')+(last&&name===null?' pol-signature-section':'')} key={scene.id} inert={opening}>
      {last&&name===null?<SignaturePrompt initial={draftName} onConfirm={confirmSignature} onBack={()=>move(7)}/>:<>
      {last?<CardGallery name={name??''} selected={selected} onNotice={setNotice} activeMotion={motion}/>:<div className="pol-visual-space">{pledge?<CommitmentVisual selected={selected}/>:<Artwork scene={scene.id} image={scene.image}/>}</div>}
      <div className="pol-copy"><span className="pol-tag">{scene.tag}</span><h1 ref={heading} tabIndex={-1}><span>{scene.title}</span> <em>{scene.accent}</em></h1><p>{scene.body}</p>
      {scene.items.length>0&&<ul>{scene.items.map(item=><li key={item}><Check size={19}/><span>{item}</span></li>)}</ul>}
      {pledge&&<PledgeBoard selected={selected} onToggle={toggle} onShuffle={shuffle} attempt={attempt}/>}
      {last&&<><div className="pol-final-message">{selected.map(i=><p key={i}><Check size={18}/>{commitments[i]}</p>)}</div><div className="pol-final-edits"><button className="pol-secondary" onClick={()=>move(7)}>Cambiar mis compromisos</button><button className="pol-secondary" onClick={editSignature}>Cambiar nombre</button></div></>}
      <p className="pol-notice" role="status" aria-live="polite">{notice}</p></div></>}
      {last&&celebration&&motion&&<div className="pol-celebration" role="status"><svg viewBox="0 0 220 140" aria-hidden="true">{[0,1,2,3,4,5].map(i=><g key={i} transform={'translate('+[24,65,155,195,80,140][i]+' '+[42,15,19,67,120,122][i]+')'}><path className="pol-celebration-star" style={{'--delay':i*60+'ms'} as CSSProperties} d="M0-13L3-3L13 0L3 3L0 13L-3 3L-13 0L-3-3Z" fill="#ffd37a"/></g>)}<rect x="80" y="27" width="60" height="85" rx="7" fill="#fff4df"/><path d="M92 69l12 12 23-28" fill="none" stroke="#244d40" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg><strong>Tu compromiso ilumina.</strong></div>}
    </section>
    <footer className="pol-footer" inert={opening}><div className="pol-nav"><button disabled={index===0} aria-label="Escena anterior" onClick={()=>move(index-1)}><ArrowLeft size={20}/></button>{last?<button className="pol-next" onClick={()=>move(0)}><RotateCcw size={19}/> Volver al inicio</button>:<button className="pol-next" onClick={()=>move(index+1)}>{pledge?<><CreditCard size={20}/> Crea tu tarjeta</>:<>Continuar recorrido<ArrowRight size={20}/></>}</button>}</div><nav aria-label="Escenas">{scenes.map((s,i)=><button key={s.id} aria-label={s.tag} aria-current={i===index?'step':undefined} onClick={()=>move(i)}/>)}</nav></footer>
    {opening&&<PolvoraOpening onComplete={finishOpening}/>}
    {socialOpen&&<SocialCarousel initial={index} motion={motion} onClose={()=>{setSocialOpen(false);socialTrigger.current?.focus({preventScroll:true})}}/>}
  </main>
}
