import {useEffect,useRef,useState} from 'react'
import type {CSSProperties} from 'react'
import {ArrowLeft,ArrowRight,Pause,Play,Share2,Check,Shuffle,MapPin,Flag,Images} from 'lucide-react'
import {motion as M,AnimatePresence} from 'motion/react'
import {actions,asset,motifs,readLocal,saveLocal,stops,styles,publicStops} from './content'
import {Road,Sign,signs} from './Road'
import {CardDeck,SocialGallery} from './Galleries'
import {InteractionHint} from '../ciudadania/InteractionHint'
import './Vial.css'
function initialIds(){const a=readLocal<unknown>('actions',null);return Array.isArray(a)?Array.from(new Set(a.filter((n):n is number=>Number.isInteger(n)&&n>=0&&n<actions.length))).slice(0,3):[0,1,2]}
function initialStyle(){const n=readLocal<unknown>('style',0);return typeof n==='number'&&Number.isInteger(n)&&n>=0&&n<styles.length?n:0}
function initialName(){const n=readLocal<unknown>('name','');return typeof n==='string'?n.slice(0,45):''}
function Glyph({id}:{id:number}){return <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={motifs[id]}/></svg>}
function Controls({first,label,animate,onNext,onBack}:{first:boolean;label:string;animate:boolean;onNext:()=>void;onBack:()=>void}){
 const [phase,setPhase]=useState(animate?'waiting':'ready')
 useEffect(()=>{if(!animate){setPhase('ready');return}if(phase!=='waiting')return;const t=setTimeout(()=>setPhase('building'),1550);return()=>clearTimeout(t)},[animate,phase])
 useEffect(()=>{if(phase!=='building')return;const t=setTimeout(()=>setPhase('ready'),630);return()=>clearTimeout(t)},[phase])
 const actual=animate?phase:'ready'
 return <div className="vial-controls" data-phase={actual}><button className="vial-prev" aria-label="Escena anterior" disabled={first||actual!=='ready'} onClick={onBack}><svg viewBox="0 0 44 44" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="22" cy="22" r="20" pathLength="1"/><path d="M29 22H15M22 15L15 22L22 29" pathLength="1" strokeWidth="2" strokeLinecap="round"/></svg></button><button className="vial-next" disabled={actual!=='ready'} onClick={onNext}><svg className="vial-button-shape" viewBox="0 0 240 48" preserveAspectRatio="none" aria-hidden="true"><path d="M1 1H216L239 24L216 47H1Z" fill="currentColor"/><path d="M1 1H216L239 24L216 47H1Z" fill="none" stroke="currentColor" pathLength="1"/></svg><span>{label}</span><ArrowRight size={19}/></button></div>
}
export function Vial(){
 const [index,setIndex]=useState(0),[opening,setOpening]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches),[reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[paused,setPaused]=useState(false),[visible,setVisible]=useState(!document.hidden)
 const [social,setSocial]=useState(false),[catalog,setCatalog]=useState(false),[signal,setSignal]=useState(0),[phase,setPhase]=useState(0)
 const [ids,setIds]=useState(initialIds),[name,setName]=useState(initialName),[draft,setDraft]=useState(name),[style,setStyle]=useState(initialStyle),[closing,setClosing]=useState<'choose'|'sign'|'card'>('choose'),[notice,setNotice]=useState('')
 const root=useRef<HTMLElement>(null),heading=useRef<HTMLHeadingElement>(null),share=useRef<HTMLButtonElement>(null),touch=useRef<{x:number;y:number}|null>(null),wheel=useRef(0)
 const s=stops[index],last=index===stops.length-1,animate=!paused&&!reduced&&visible&&!social&&!catalog
 const sceneKey=s.id+(last?closing:'')
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)'),update=()=>setReduced(m.matches),visibility=()=>setVisible(!document.hidden);m.addEventListener('change',update);document.addEventListener('visibilitychange',visibility);return()=>{m.removeEventListener('change',update);document.removeEventListener('visibilitychange',visibility)}},[])
 useEffect(()=>{if(!opening)return;if(!animate){setOpening(false);return}const t=setTimeout(()=>setOpening(false),3400);return()=>clearTimeout(t)},[opening,animate])
 useEffect(()=>saveLocal('actions',ids),[ids]);useEffect(()=>saveLocal('name',name),[name]);useEffect(()=>saveLocal('style',style),[style])
 useEffect(()=>{if(!opening){heading.current?.focus({preventScroll:true});window.scrollTo(0,0)}const next=stops[index+1];if(next){const im=new Image();im.src=asset(next.art)}},[sceneKey,index,opening])
 function move(n:number){if(opening||social||catalog||n<0||n>=stops.length)return;setIndex(n);setNotice('');if(n===stops.length-1)setClosing('choose')}
 function sign(anonymous=false){setName(anonymous?'':draft.trim());setClosing('card');setNotice('')}
 function next(){if(last){if(closing==='choose'){if(!ids.length){setNotice('Elige al menos un compromiso.');return}setDraft(name);setClosing('sign');setNotice('')}else if(closing==='sign')sign();else move(0)}else move(index+1)}
 function back(){if(last&&closing!=='choose'){setClosing('choose');return}move(index-1)}
 useEffect(()=>{const node=root.current;if(!node)return;function scroll(e:WheelEvent){if(opening||last||s.id==='senalizacion'||social||catalog||e.ctrlKey||e.metaKey||Math.abs(e.deltaY)<Math.abs(e.deltaX)||document.documentElement.scrollHeight>innerHeight+4||e.target instanceof Element&&e.target.closest('button,input,a,dialog'))return;e.preventDefault();if(Math.abs(e.deltaY)<20||performance.now()<wheel.current)return;wheel.current=performance.now()+850;move(index+(e.deltaY>0?1:-1))}
 function key(e:KeyboardEvent){if(opening){if(e.key==='Escape')setOpening(false);return}if(last||social||catalog||e.target instanceof Element&&e.target.closest('button,input,a,dialog,[tabindex="0"]'))return;const d=['ArrowRight','ArrowDown','PageDown'].includes(e.key)?1:['ArrowLeft','ArrowUp','PageUp'].includes(e.key)?-1:0;if(d){e.preventDefault();move(index+d)}}
 node.addEventListener('wheel',scroll,{passive:false});window.addEventListener('keydown',key);return()=>{node.removeEventListener('wheel',scroll);window.removeEventListener('keydown',key)}
 })
 function random(){const pool=actions.map((_,i)=>i);for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}setIds(pool.slice(0,3));setNotice('')}
 const theme={'--vial-bg':s.bg,'--vial-ink':s.ink,'--vial-accent':s.color,'--ciu-bg':s.bg,'--ciu-ink':s.ink,'--ciu-accent':s.color} as CSSProperties
 const publicIndex=publicStops.findIndex(p=>p.id===s.id)
 return <main ref={root} className="vial" style={theme} data-scene={s.id} data-motion={animate&&!opening?'on':'off'} data-opening={opening}
 onTouchStart={e=>{touch.current=null;if(opening||last||social||catalog||e.target instanceof Element&&e.target.closest('button,a,input,dialog'))return;touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}} onTouchEnd={e=>{const a=touch.current;touch.current=null;if(!a||document.documentElement.scrollHeight>innerHeight+4)return;const dx=e.changedTouches[0].clientX-a.x,dy=e.changedTouches[0].clientY-a.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.3)move(index+(dx<0?1:-1))}}>
 <header className="vial-header" inert={opening}><a href="/" aria-label="Volver a las experiencias"><ArrowLeft size={20}/></a><span><MapPin size={15}/> Gachetá · Cultura ciudadana</span><div><button ref={share} aria-label="Compartir campaña" onClick={()=>setSocial(true)}><Share2 size={20}/></button><button aria-label={paused?'Activar animaciones':'Pausar animaciones'} disabled={reduced} onClick={()=>setPaused(p=>!p)}>{paused||reduced?<Play size={20}/>:<Pause size={20}/>}</button></div></header>
 <div className="vial-stage" inert={opening}>
 <AnimatePresence mode="wait" initial={false}>
 <M.section key={sceneKey} className={'vial-scene vial-scene-'+s.id+(last?' vial-'+closing:'')} initial={animate?{opacity:0,x:16}:false} animate={{opacity:1,x:0}} exit={animate?{opacity:0,x:-12}:{opacity:1}} transition={{duration:animate?.24:0}}>
 <div className="vial-headline"><div className="vial-location"><span className="vial-km">KM {String(index).padStart(2,'0')}</span><span>{s.place}</span></div>
 <h1 ref={heading} tabIndex={-1}>{last&&closing==='sign'?<>Tu nombre, <em>tu compromiso.</em></>:last&&closing==='card'?<>Una ruta, <em>muchas vidas.</em></>:<>{s.title} <em>{s.accent}</em></>}</h1></div>
 {last&&closing==='card'?<div className="vial-deck-wrap"><CardDeck name={name} ids={ids} index={style} setIndex={setStyle} onModalChange={setCatalog} animate={animate}/></div>:<div className="vial-illustration"><Road scene={index}/><img src={asset(s.art)} alt={'Ilustración artesanal: '+s.place} decoding="async"/></div>}
 <div className="vial-message">
 {last&&closing==='sign'?<><p>Firma tu tarjeta o participa de manera anónima. Tu nombre solo se guarda en este dispositivo.</p><form className="vial-sign" onSubmit={e=>{e.preventDefault();sign()}}><label htmlFor="vial-name">Nombre o apodo (opcional)</label><input id="vial-name" maxLength={45} value={draft} onChange={e=>setDraft(e.target.value)} placeholder="¿Cómo quieres firmar?"/><button type="submit">Revelar mi tarjeta</button><button type="button" onClick={()=>sign(true)}>Continuar sin nombre</button></form></>:last&&closing==='card'?<><p>{name?name+', ':''}comparte tu compromiso con quienes recorren las mismas vías.</p><InteractionHint kind="swipe">Desliza o abre el catálogo</InteractionHint><div className="vial-edit"><button onClick={()=>setClosing('choose')}>Cambiar compromisos</button><button onClick={()=>{setDraft(name);setClosing('sign')}}>Cambiar nombre</button></div></>:<>
 <p>{s.body}</p>
 {s.id==='senalizacion'?<div className="vial-sign-lab"><InteractionHint>Selecciona una señal</InteractionHint><div className="vial-sign-options">{signs.map((sign,i)=><button key={sign.name} aria-pressed={i===signal} onClick={()=>setSignal(i)}><Sign index={i} phase={phase}/><strong>{sign.name}</strong></button>)}</div><div className="vial-explanation" role="status">{signs[signal].message}</div>{signal===2&&<div className="vial-phases">{['Rojo','Amarillo','Verde'].map((p,i)=><button key={p} aria-pressed={phase===i} onClick={()=>setPhase(i)}>{p}</button>)}</div>}</div>:
 last?<div className="vial-commit"><div><strong>{ids.length}/3 compromisos</strong><InteractionHint>Elige o cambia</InteractionHint></div><div className="vial-chips">{actions.map((a,i)=><button key={a} aria-pressed={ids.includes(i)} disabled={!ids.includes(i)&&ids.length>=3} onClick={()=>{setIds(old=>old.includes(i)?old.filter(n=>n!==i):old.length<3?[...old,i]:old);setNotice('')}}><Glyph id={i}/><span>{a}</span>{ids.includes(i)&&<Check size={16}/>}</button>)}</div><button className="vial-random" onClick={random}><Shuffle size={17}/> Elegir tres al azar</button></div>:
 <div className="vial-tips">{s.tips.map((t,i)=><div key={t}><Glyph id={(index+i)%motifs.length}/><span>{t}</span></div>)}<InteractionHint kind="observe">Observa y continúa</InteractionHint></div>}
 </>}
 {notice&&<div className="vial-notice" role="status">{notice}</div>}
 </div>
 </M.section>
 </AnimatePresence></div>
 <footer className="vial-footer" inert={opening}><nav aria-label="Hitos del recorrido">{stops.map((v,i)=><button key={v.id} title={v.place} aria-label={(i+1)+' · '+v.place} aria-current={i===index?'step':undefined} data-passed={i<index} onClick={()=>move(i)}>{i===stops.length-1?<Flag size={13}/>:<span>{i+1}</span>}</button>)}</nav><Controls key={sceneKey} first={index===0} label={last?closing==='choose'?'Crea tu tarjeta':closing==='sign'?'Revelar tarjeta':'Volver al inicio':'Continuar recorrido'} animate={animate&&!opening} onNext={next} onBack={back}/><div className="vial-footer-side"><Images size={15}/><span>{index+1} de {stops.length} hitos</span></div></footer>
 {opening&&<button className="vial-opening" aria-label="Omitir apertura" onClick={()=>setOpening(false)}><div className="vial-opening-road"><Road opening/></div><div className="vial-opening-title"><small>Gachetá · Movilidad segura</small><strong>Todos tenemos<br/>un destino.</strong><span>El camino también es de todos.</span><InteractionHint>Toca para continuar</InteractionHint></div></button>}
 {social&&<SocialGallery initial={publicIndex} onClose={()=>{setSocial(false);requestAnimationFrame(()=>share.current?.focus())}}/>}
 </main>
}
