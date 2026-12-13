import {useEffect,useRef,useState} from 'react'
import type {CSSProperties} from 'react'
import {ArrowLeft,ArrowRight,Check,Pause,Play,Share2,Shuffle,RotateCcw,Heart,Images} from 'lucide-react'
import {AmbientField} from '../artwork/AmbientField'
import {InteractionHint} from '../ciudadania/InteractionHint'
import {Artwork,Glyph,Paw} from './Artwork'
import {CardDeck,SocialGallery} from './Galleries'
import {actions,asset,readLocal,saveLocal,stops,styles} from './content'
import '../ciudadania/Ciudadania.css'
import './Animal.css'

function initialIds(){const a=readLocal<unknown>('actions',null);return Array.isArray(a)?Array.from(new Set(a.filter((n):n is number=>Number.isInteger(n)&&n>=0&&n<actions.length))).slice(0,3):[0,2,5]}
function initialName(){const n=readLocal<unknown>('name','');return typeof n==='string'?n.slice(0,45):''}
function initialStyle(){const n=readLocal<unknown>('style',0);return typeof n==='number'&&Number.isInteger(n)&&n>=0&&n<styles.length?n:0}
export function Animal(){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[visible,setVisible]=useState(()=>!document.hidden)
 const [opening,setOpening]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches),[social,setSocial]=useState(false),[catalog,setCatalog]=useState(false)
 const [ids,setIds]=useState(initialIds),[name,setName]=useState(initialName),[draft,setDraft]=useState(name),[style,setStyle]=useState(initialStyle),[closing,setClosing]=useState<'choose'|'sign'|'card'>('choose'),[notice,setNotice]=useState('')
 const root=useRef<HTMLElement>(null),heading=useRef<HTMLHeadingElement>(null),share=useRef<HTMLButtonElement>(null),touch=useRef<{x:number;y:number}|null>(null),wheel=useRef({sum:0,last:0,until:0})
 const stop=stops[index],last=index===stops.length-1,animate=!paused&&!reduced&&visible&&!social&&!catalog,sceneKey=stop.id+(last?closing:'')
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)'),change=()=>setReduced(m.matches),vis=()=>setVisible(!document.hidden);m.addEventListener('change',change);document.addEventListener('visibilitychange',vis);return()=>{m.removeEventListener('change',change);document.removeEventListener('visibilitychange',vis)}},[])
 useEffect(()=>{if(!opening)return;if(reduced||!visible){setOpening(false);return}const t=window.setTimeout(()=>setOpening(false),2500);return()=>clearTimeout(t)},[opening,reduced,visible])
 useEffect(()=>saveLocal('actions',ids),[ids]);useEffect(()=>saveLocal('name',name),[name]);useEffect(()=>saveLocal('style',style),[style])
 useEffect(()=>{if(!opening){heading.current?.focus({preventScroll:true});window.scrollTo(0,0)}const n=stops[index+1];if(n){const i=new Image();i.src=asset(n.art)}},[index,opening,closing])
 function move(i:number){if(opening||social||catalog||i<0||i>=stops.length||i===index)return;setNotice('');setClosing('choose');setIndex(i)}
 function sign(anonymous=false){setName(anonymous?'':draft.trim());setClosing('card');setNotice('')}
 function next(){if(!last){move(index+1);return}if(closing==='choose'){if(!ids.length){setNotice('Elige al menos un compromiso.');return}setDraft(name);setClosing('sign')}else if(closing==='sign')sign();else move(0)}
 function back(){setNotice('');if(last&&closing!=='choose'){setDraft(name);setClosing(closing==='card'?'sign':'choose');return}move(index-1)}
 useEffect(()=>{const el=root.current;if(!el)return;function nav(d:number){setNotice('');setClosing('choose');setIndex(i=>Math.max(0,Math.min(stops.length-1,i+d)))}
 function key(e:KeyboardEvent){if(opening){if(e.key==='Escape')setOpening(false);return}if(last||social||catalog||e.altKey||e.ctrlKey||e.metaKey||e.target instanceof Element&&e.target.closest('input,button,a,textarea,select,[tabindex="0"]'))return;const d=['ArrowRight','ArrowDown','PageDown'].includes(e.key)?1:['ArrowLeft','ArrowUp','PageUp'].includes(e.key)?-1:0;if(d){e.preventDefault();nav(d)}}
 function onWheel(e:WheelEvent){if(opening||last||social||catalog||e.ctrlKey||e.metaKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.target instanceof Element&&e.target.closest('button,a,input,dialog')||document.documentElement.scrollHeight>innerHeight+3)return;e.preventDefault();const now=performance.now(),w=wheel.current;if(now-w.last>180)w.sum=0;w.last=now;if(now<w.until)return;const d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);if(Math.sign(d)!==Math.sign(w.sum))w.sum=0;w.sum+=d;if(Math.abs(w.sum)>65){nav(w.sum>0?1:-1);w.sum=0;w.until=now+800}}
 window.addEventListener('keydown',key);el.addEventListener('wheel',onWheel,{passive:false});return()=>{window.removeEventListener('keydown',key);el.removeEventListener('wheel',onWheel)}},[opening,last,social,catalog])
 function random(){const a=actions.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}setIds(a.slice(0,3));setNotice('')}
 const theme={'--animal-bg':stop.bg,'--animal-ink':stop.ink,'--animal-accent':stop.color,'--animal-sage':'#879C7D','--ciu-bg':stop.bg,'--ciu-ink':stop.ink,'--ciu-accent':stop.color} as CSSProperties
 return <main ref={root} className="animal" data-scene={stop.id} data-motion={animate&&!opening?'on':'off'} data-opening={opening} style={theme}
 onTouchStart={e=>{touch.current=null;if(opening||last||social||catalog||e.target instanceof Element&&e.target.closest('button,a,input,dialog'))return;touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}} onTouchEnd={e=>{const s=touch.current;touch.current=null;if(!s||document.documentElement.scrollHeight>innerHeight+3)return;const dx=e.changedTouches[0].clientX-s.x,dy=e.changedTouches[0].clientY-s.y;if(Math.abs(dy)>65&&Math.abs(dy)>Math.abs(dx)*1.25)move(index+(dy<0?1:-1))}}>
 <AmbientField/>
 <header className="animal-header" inert={opening}><a href="/" aria-label="Volver a las experiencias"><ArrowLeft size={20}/></a><span><Paw size={17}/> Gachetá · Bienestar animal</span><div><button ref={share} aria-label="Compartir campaña" aria-haspopup="dialog" aria-expanded={social} onClick={()=>setSocial(true)}><Share2 size={20}/></button><button disabled={reduced} aria-pressed={paused||reduced} aria-label={paused?'Activar animaciones':'Pausar animaciones'} onClick={()=>setPaused(v=>!v)}>{paused||reduced?<Play size={20}/>:<Pause size={20}/>}</button></div></header>
 <section key={sceneKey} className={'animal-scene '+(last?'animal-final ':'')+(last&&closing==='card'?'animal-card':'')} inert={opening}>
 <div className="animal-visual">{last&&closing==='card'?<CardDeck name={name} ids={ids} index={style} setIndex={setStyle} onModalChange={setCatalog}/>:<Artwork stop={stop}/>}</div>
 <div className="animal-copy">
 <div className="animal-kicker"><span><Paw size={15}/> {stop.place}</span><InteractionHint kind={last?(closing==='card'?'swipe':'tap'):'observe'}>{last?(closing==='card'?'Explora tus postales':closing==='sign'?'Firma si quieres':'Elige tus compromisos'):'Observa y continúa'}</InteractionHint></div>
 {last&&closing==='sign'?<><h1 ref={heading} tabIndex={-1}>Tu nombre, <em>tu huella.</em></h1><p>Firma tu postal o participa sin nombre. Solo se guarda en este dispositivo.</p><form className="ciu-sign" onSubmit={e=>{e.preventDefault();sign()}}><label htmlFor="animal-name">Nombre o apodo (opcional)</label><input id="animal-name" value={draft} maxLength={45} onChange={e=>setDraft(e.target.value)} placeholder="Tu nombre"/><button type="submit">Revelar mi postal</button><button className="ciu-link" type="button" onClick={()=>sign(true)}>Continuar sin nombre</button></form></>:
 last&&closing==='card'?<><h1 ref={heading} tabIndex={-1}>Una huella, <em>mucho amor.</em></h1><p>{name?name+', ':''}tu compromiso puede inspirar a más personas.</p><div className="ciu-final-actions"><button onClick={()=>setClosing('choose')}>Cambiar compromisos</button><button onClick={()=>{setDraft(name);setClosing('sign')}}>Cambiar nombre</button></div></>:
 <><h1 ref={heading} tabIndex={-1}>{stop.title} <em>{stop.accent}</em></h1><p>{stop.body}</p>{last?<div className="ciu-commit"><strong>{ids.length}/3 · Compromisos elegidos</strong><div>{actions.map((a,i)=><button key={a} aria-pressed={ids.includes(i)} disabled={!ids.includes(i)&&ids.length>=3} onClick={()=>{setNotice('');setIds(old=>old.includes(i)?old.filter(n=>n!==i):old.length<3?[...old,i]:old)}}><Glyph id={i}/><span>{a}</span>{ids.includes(i)&&<Check size={15}/>}</button>)}</div><button className="ciu-random" onClick={random}><Shuffle size={16}/> Elegir tres al azar</button></div>:<ul>{stop.tips.map((t,i)=><li key={t} style={{'--delay':(650+i*130)+'ms'} as CSSProperties}><Glyph id={[5,1,0,3,2,5,4,5][index]}/>{t}</li>)}</ul>}</>}
 {notice&&<p className="animal-notice" role="status">{notice}</p>}
 </div>
 </section>
 <footer className="animal-footer" inert={opening}><div className="animal-nav"><button aria-label="Escena anterior" disabled={index===0} onClick={back}><ArrowLeft size={19}/></button><button className="animal-next" onClick={next}>{last?(closing==='card'?'Volver al inicio':closing==='sign'?'Revelar postal':'Crea tu postal'):'Continuar recorrido'}{last&&closing==='card'?<RotateCcw size={17}/>:last&&closing==='choose'?<Images size={18}/>:<ArrowRight size={18}/>}</button></div><nav aria-label="Escenas del recorrido">{stops.map((s,i)=><button key={s.id} aria-label={(i+1)+' · '+s.place} title={s.place} aria-current={i===index?'step':undefined} onClick={()=>move(i)}><Paw size={17}/><span>{i+1}</span></button>)}</nav></footer>
 {opening&&<button className="animal-opening" aria-label="Omitir animación de apertura" onClick={()=>setOpening(false)}><div className="animal-opening-inner"><svg viewBox="0 0 120 120" aria-hidden="true" fill="none"><path className="animal-opening-line" pathLength="1" d="M60 103C25 78 7 60 15 35Q27 7 60 36Q93 7 105 35C113 60 95 78 60 103Z" stroke="currentColor" strokeWidth="2.2"/></svg><span className="animal-opening-paw"><Paw size={76}/></span><strong>Ellos también<br/>son familia.</strong><span><Heart size={15}/> Una vida que cuidamos.</span><small>Toca para comenzar</small></div></button>}
 {social&&<SocialGallery initial={index} onClose={()=>{setSocial(false);requestAnimationFrame(()=>share.current?.focus())}}/>}
 </main>
}
