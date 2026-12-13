import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, Check, CreditCard, Pause, Play, Share2, Shuffle, RotateCcw, MapPin } from 'lucide-react'
import { AmbientField } from '../artwork/AmbientField'
import { actions, asset, publicStops, questions, readLocal, saveLocal, stops, styles } from './content'
import { Art, Opening, Symbol } from './Art'
import { CardDeck, SocialGallery } from './Galleries'
import { InteractionHint } from './InteractionHint'
import './Ciudadania.css'

function validArray(value:unknown,limit:number,max:number){return Array.isArray(value)?Array.from(new Set(value.filter((n):n is number=>Number.isInteger(n)&&n>=0&&n<limit))).slice(0,max):[]}
function initialAnswers(){const a=readLocal<unknown>('answers',[]);return questions.map((q,i)=>Array.isArray(a)&&Number.isInteger(a[i])&&a[i]>=0&&a[i]<q.options.length?Number(a[i]):-1)}
function initialName(){const n=readLocal<unknown>('name',null);return typeof n==='string'?n.slice(0,45):null}
function initialStyle(){const n=readLocal<unknown>('style',0);return typeof n==='number'&&Number.isInteger(n)&&n>=0&&n<styles.length?n:0}
function randomActions(){const ids=actions.map((_,i)=>i);for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}return ids.slice(0,3)}
function Navigation({first,last,create,signing,motion,opening,onBack,onNext,onReady}:{first:boolean;last:boolean;create:boolean;signing:boolean;motion:boolean;opening:boolean;onBack:()=>void;onNext:()=>void;onReady:()=>void}){
 const [phase,setPhase]=useState('waiting'),nav=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  if(opening)return
  if(!motion){setPhase('ready');return}
  if(phase!=='waiting')return
  let live=true,timer:number|undefined
  const begin=()=>{if(live){clearTimeout(timer);setPhase('building')}}
  const frame=requestAnimationFrame(()=>{
   const content=nav.current?.closest('main')?.querySelector('.ciu-content')
   const entries=content?.getAnimations?.({subtree:true}).filter(a=>Number.isFinite(a.effect?.getComputedTiming().endTime??Infinity))??[]
   timer=window.setTimeout(begin,entries.length?Math.max(1700,...entries.map(a=>Number(a.effect?.getComputedTiming().endTime??0)+150)):1100)
   if(entries.length)void Promise.allSettled(entries.map(a=>a.finished)).then(begin)
  })
  return()=>{live=false;cancelAnimationFrame(frame);clearTimeout(timer)}
 },[opening,motion,phase])
 useEffect(()=>{if(phase!=='building')return;const t=window.setTimeout(()=>setPhase('ready'),700);return()=>clearTimeout(t)},[phase])
 const actual=opening?'waiting':motion?phase:'ready'
 useEffect(()=>{if(actual==='ready')onReady()},[actual,onReady])
 return <div ref={nav} className="ciu-nav" data-phase={actual} data-first={first}><button className="ciu-back" aria-label="Escena anterior" disabled={first||actual!=='ready'} onClick={onBack}><svg viewBox="0 0 44 44" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="22" cy="22" r="20" pathLength="1"/><path d="M29 22H15M22 15L15 22L22 29" pathLength="1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></button><button className="ciu-next" disabled={actual!=='ready'} onClick={onNext}><svg className="ciu-capsule" viewBox="0 0 220 44" preserveAspectRatio="none" aria-hidden="true"><rect x="1" y="1" width="218" height="42" rx="21" fill="currentColor"/><rect x="1" y="1" width="218" height="42" rx="21" fill="none" stroke="currentColor" pathLength="1"/></svg><span>{last?'Volver al inicio':create?'Crea tu postal':signing?'Revelar postal':'Continuar recorrido'}</span>{last?<RotateCcw size={18}/>:create?<CreditCard size={19}/>:<svg className="ciu-next-arrow" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path pathLength="1" d="M4 12H19M12 5L19 12L12 19"/></svg>}</button></div>
}
export function Ciudadania(){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[visible,setVisible]=useState(()=>!document.hidden)
 const [opening,setOpening]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches),[social,setSocial]=useState(false),[catalog,setCatalog]=useState(false)
 const [answers,setAnswers]=useState(initialAnswers),[question,setQuestion]=useState(0),[streetMode,setStreetMode]=useState<'limpieza'|'residuos'|'movilidad'>('limpieza')
 const [selected,setSelected]=useState(()=>{const ids=validArray(readLocal('actions',null),actions.length,3);return ids.length?ids:[0,3,4]}),[name,setName]=useState(initialName),[draft,setDraft]=useState(name??''),[style,setStyle]=useState(initialStyle),[closing,setClosing]=useState<'choose'|'sign'|'card'>('choose'),[notice,setNotice]=useState('')
 const root=useRef<HTMLElement>(null),heading=useRef<HTMLHeadingElement>(null),share=useRef<HTMLButtonElement>(null),touch=useRef<{x:number;y:number}|null>(null),wheel=useRef({last:0,sum:0,until:0})
 const stop=stops[index],last=index===stops.length-1,motion=!paused&&!reduced&&visible&&!social&&!catalog,activeMotion=motion&&!opening
 const sceneKey=stop.id+(last?closing:'')
 const [settled,setSettled]=useState('')
 const markReady=useCallback(()=>setSettled(sceneKey),[sceneKey])
 const entry=activeMotion&&settled!==sceneKey
 const quiz=stop.id==='decisiones',transform=stop.id==='transformacion',complete=answers.every(n=>n>=0),q=questions[question]
 const finishOpening=useCallback(()=>setOpening(false),[])
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)'),update=()=>setReduced(m.matches),visibility=()=>setVisible(!document.hidden);m.addEventListener('change',update);document.addEventListener('visibilitychange',visibility);return()=>{m.removeEventListener('change',update);document.removeEventListener('visibilitychange',visibility)}},[])
 useEffect(()=>{if(!opening)return;if(reduced||!visible){finishOpening();return}const timer=window.setTimeout(finishOpening,3900);return()=>clearTimeout(timer)},[opening,reduced,visible,finishOpening])
 useEffect(()=>saveLocal('answers',answers),[answers]);useEffect(()=>saveLocal('actions',selected),[selected]);useEffect(()=>saveLocal('name',name),[name]);useEffect(()=>saveLocal('style',style),[style])
 useEffect(()=>{if(!opening){heading.current?.focus({preventScroll:true});window.scrollTo(0,0)}const next=stops[index+1];if(next){const img=new Image();img.src=asset(next.art)}},[index,opening,closing])
 const move=useCallback((next:number)=>{
  if(opening||social||catalog||next<0||next>=stops.length)return
  if(next>6&&!complete){if(index!==6)setSettled('');setIndex(6);setQuestion(Math.max(0,answers.findIndex(n=>n<0)));setNotice('Completa las tres situaciones para descubrir tu paisaje.');return}
  setNotice('');if(next!==index)setSettled('');setIndex(next);if(next===8)setClosing('choose')
 },[opening,social,catalog,complete,answers,index])
 const next=useCallback(()=>{
  if(last){if(closing==='choose'){if(!selected.length){setNotice('Elige al menos un compromiso.');return}setDraft(name??'');setClosing('sign');setNotice('')}else if(closing==='sign'){setName(draft.trim());setClosing('card')}else move(0)}
  else move(index+1)
 },[last,closing,selected.length,name,draft,move,index])
 const back=()=>{setNotice('');if(last&&closing!=='choose'){setClosing('choose');return}move(index-1)}
 useEffect(()=>{const node=root.current;if(!node)return
  function onWheel(e:WheelEvent){if(opening||last||quiz||social||catalog||e.ctrlKey||e.metaKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||document.querySelector('dialog[open]'))return;if(e.target instanceof Element&&e.target.closest('input,button,textarea,select,a'))return;if(document.documentElement.scrollHeight>innerHeight+3)return;e.preventDefault();const now=performance.now(),w=wheel.current;if(now-w.last>180)w.sum=0;w.last=now;if(now<w.until)return;const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);if(Math.sign(delta)!==Math.sign(w.sum))w.sum=0;w.sum+=delta;if(Math.abs(w.sum)>65){w.until=now+800;move(index+(w.sum>0?1:-1));w.sum=0}}
  function key(e:KeyboardEvent){if(opening){if(e.key==='Escape')finishOpening();return}if(last||quiz||social||catalog||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.target instanceof Element&&e.target.closest('button,a,input,textarea,select,[tabindex="0"]'))return;const d=['ArrowDown','ArrowRight','PageDown'].includes(e.key)?1:['ArrowUp','ArrowLeft','PageUp'].includes(e.key)?-1:0;if(d){e.preventDefault();move(index+d)}}
  node.addEventListener('wheel',onWheel,{passive:false});window.addEventListener('keydown',key);return()=>{node.removeEventListener('wheel',onWheel);window.removeEventListener('keydown',key)}
 },[opening,last,quiz,social,catalog,index,move,finishOpening])
 function answer(n:number){setAnswers(old=>old.map((v,i)=>i===question?n:v));setNotice('')}
 function toggle(n:number){setNotice('');setSelected(old=>old.includes(n)?old.filter(id=>id!==n):old.length<3?[...old,n]:old)}
 function sign(anonymous=false){setName(anonymous?'':draft.trim());setClosing('card');setNotice('')}
 const publicIndex=publicStops.findIndex(s=>s.id===stop.id)
 const theme={'--ciu-bg':stop.bg,'--ciu-ink':stop.ink,'--ciu-accent':stop.color,'--veil':stop.bg,'--a':stop.color,'--b':'#819453','--c':'#e4ba69','--d':'#b85d39'} as CSSProperties
 return <main ref={root} className="ciudadania" style={theme} data-scene={stop.id} data-motion={activeMotion?'on':'off'} data-entry={entry?'running':'settled'} data-opening={opening}
 onTouchStart={e=>{touch.current=null;if(opening||last||quiz||social||catalog||e.target instanceof Element&&e.target.closest('button,a,input,dialog'))return;touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}} onTouchEnd={e=>{const s=touch.current;touch.current=null;if(!s||document.documentElement.scrollHeight>innerHeight+3)return;const dx=e.changedTouches[0].clientX-s.x,dy=e.changedTouches[0].clientY-s.y;if(Math.abs(dy)>65&&Math.abs(dy)>Math.abs(dx)*1.3)move(index+(dy<0?1:-1))}}>
 <AmbientField/>
 <header className="ciu-header" inert={opening}><a href="/" aria-label="Volver a las experiencias"><ArrowLeft size={20}/></a><span><MapPin size={15}/> Gachetá · Cultura ciudadana</span><div><button ref={share} aria-label="Compartir campaña" aria-haspopup="dialog" aria-expanded={social} onClick={()=>setSocial(true)}><Share2 size={20}/></button><button disabled={reduced} aria-label={paused?'Activar animaciones':'Pausar animaciones'} onClick={()=>setPaused(v=>!v)}>{paused||reduced?<Play size={20}/>:<Pause size={20}/>}</button></div></header>
 <section key={sceneKey} className={'ciu-content '+(last?'ciu-final':'')+(last&&closing==='card'?' ciu-card-scene':'')} inert={opening}>
 {last&&closing==='card'?<CardDeck name={name??''} ids={selected} index={style} setIndex={setStyle} onModalChange={setCatalog}/>:<div className="ciu-art-space"><Art stop={stop} answers={answers} quizArt={quiz?(question===0&&answers[question]<0?'decisiones':q.art):stop.id==='calles'?streetMode:stop.id==='saludo'?'bienvenida':undefined}/></div>}
 <div className="ciu-copy">
 <div className="ciu-place"><span className="ciu-place-name"><MapPin size={14}/> {stop.place}</span>{stop.id==='calles'?<InteractionHint>Explora las opciones</InteractionHint>:quiz?<InteractionHint>Elige una respuesta</InteractionHint>:transform?<InteractionHint kind="observe">Observa tu paisaje</InteractionHint>:last&&closing==='choose'?<InteractionHint>Elige o cambia</InteractionHint>:last&&closing==='sign'?<InteractionHint>Firma si quieres</InteractionHint>:last&&closing==='card'?<InteractionHint kind="swipe">Explora tus postales</InteractionHint>:<InteractionHint kind="observe">Observa y continúa</InteractionHint>}</div>
 {last&&closing==='sign'?<><h1 ref={heading} tabIndex={-1}>Tu nombre, <em>tu huella.</em></h1><p>Firma tu postal o participa de manera anónima. Solo se guarda en este dispositivo.</p><form className="ciu-sign" onSubmit={e=>{e.preventDefault();sign()}}><label htmlFor="ciu-name">Nombre o apodo (opcional)</label><input id="ciu-name" maxLength={45} value={draft} onChange={e=>setDraft(e.target.value)} placeholder="¿Cómo quieres firmar?"/><button type="submit">Revelar mi postal</button><button type="button" className="ciu-link" onClick={()=>sign(true)}>Continuar sin nombre</button></form></>:
 last&&closing==='card'?<><h1 ref={heading} tabIndex={-1}>Una postal, <em>muchas acciones.</em></h1><p>{name?name+', ':''}tu mensaje puede inspirar a más personas.</p><div className="ciu-final-actions"><button onClick={()=>setClosing('choose')}>Cambiar compromisos</button><button onClick={()=>{setDraft(name??'');setClosing('sign')}}>Cambiar nombre</button></div></>:
 <><h1 ref={heading} tabIndex={-1}><span>{stop.title}</span> <em>{stop.accent}</em></h1><p>{stop.body}</p>
 {stop.id==='calles'?<><div className="ciu-street-tabs" aria-label="Explora nuestras calles">{(['limpieza','residuos','movilidad'] as const).map((id,i)=><button key={id} aria-pressed={streetMode===id} onClick={()=>setStreetMode(id)}>{['Limpieza','Residuos','Movilidad'][i]}</button>)}</div>{streetMode==='residuos'?<div className="ciu-bins" key="residuos">{[['#fff','#333','Blanco','Aprovechables limpios y secos'],['#426d40','#fff','Verde','Orgánicos aprovechables'],['#292929','#fff','Negro','No aprovechables']].map(([bg,fg,label,description])=><div key={label}><svg viewBox="0 0 40 48" aria-hidden="true"><path d="M9 12H31L29 44H11Z" fill={bg} stroke="#414638"/><path d="M7 10H33M16 6H24" stroke="#414638" strokeWidth="2.5"/><path d="M15 21L20 16L25 21M25 21V30H16" stroke={fg} fill="none" strokeWidth="1.8"/></svg><strong>{label}</strong><small>{description}</small></div>)}</div>:<ul key={streetMode}>{(streetMode==='movilidad'?['Cruzar por lugares seguros.','Respetar señales y pasos peatonales.']:['Depositar residuos en el lugar indicado.','Mantener limpias calles y andenes.']).map((t,i)=><li key={t}><Symbol id={streetMode==='movilidad'?2:i}/>{t}</li>)}</ul>}</>:
 quiz?<div className="ciu-quiz"><div className="ciu-quiz-top"><strong>{q.place} · {question+1}/3</strong><div>{questions.map((_,i)=><button key={i} aria-label={'Situación '+(i+1)} aria-pressed={question===i} onClick={()=>setQuestion(i)}>{answers[i]>=0?<Check size={15}/>:i+1}</button>)}</div></div><h2 key={question}>{q.prompt}</h2><div className="ciu-options" key={question}>{q.options.map((option,i)=><button key={option} aria-pressed={answers[question]===i} onClick={()=>answer(i)}><span>{String.fromCharCode(65+i)}</span>{option}</button>)}</div>{answers[question]>=0&&<div className="ciu-feedback" key={question+':'+answers[question]} role="status"><strong>{answers[question]===q.correct?'¡Una gran decisión!':'También puedes elegir otra forma de actuar.'}</strong><small>{q.feedback}</small>{question<2&&<button onClick={()=>setQuestion(i=>i+1)}>Siguiente situación <ArrowRight size={15}/></button>}</div>}</div>:
 transform?<div className="ciu-transform"><span>{answers[0]===1?'Parque cuidado':'Cuidemos el parque'}</span><span>{answers[1]===0?'Camino seguro':'Hagamos el camino seguro'}</span><span>{answers[2]===2?'Vecinos que dialogan':'Promovamos el diálogo'}</span><button className="ciu-link" onClick={()=>move(6)}>Volver a mis decisiones</button></div>:
 last?<div className="ciu-commit"><strong>{selected.length}/3 · Elige de uno a tres compromisos.</strong><div>{actions.map((a,i)=><button key={a} aria-pressed={selected.includes(i)} disabled={!selected.includes(i)&&selected.length>=3} onClick={()=>toggle(i)}><Symbol id={i}/><span>{a}</span>{selected.includes(i)&&<Check size={15}/>}</button>)}</div><button className="ciu-random" onClick={()=>{setSelected(randomActions());setNotice('')}} aria-label="Elegir tres al azar"><Shuffle size={18}/> Elegir tres al azar</button></div>:
 <ul>{stop.tips.map((t,i)=><li key={t}><Symbol id={stop.id==='naturaleza'?4:stop.id==='vecinos'?3:stop.id==='parque'?0:i}/>{t}</li>)}</ul>}
 </>}
 {notice&&<p className="ciu-notice" role="status">{notice}</p>}
 </div>
 </section>
 <footer className="ciu-footer" inert={opening}><Navigation key={sceneKey} first={index===0} last={last&&closing==='card'} create={last&&closing==='choose'} signing={last&&closing==='sign'} opening={opening} motion={activeMotion} onBack={back} onNext={next} onReady={markReady}/><nav aria-label="Escenas del recorrido">{stops.map((s,i)=><button key={s.id} title={s.place} aria-label={(i+1)+' · '+s.place} aria-current={i===index?'step':undefined} onClick={()=>move(i)}><span/></button>)}</nav></footer>
 {opening&&<Opening onClose={finishOpening}/>}
 {social&&<SocialGallery initial={publicIndex<0?publicStops.length-1:publicIndex} onClose={()=>{setSocial(false);requestAnimationFrame(()=>share.current?.focus())}}/>}
 </main>
}
