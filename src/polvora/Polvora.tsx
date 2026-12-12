import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, Check, Pause, Play, Shuffle, RotateCcw } from 'lucide-react'
import { AmbientField } from '../artwork/AmbientField'
import { scenes, commitments } from './content'
import { Artwork, InstitutionalLogos, imagePath } from './Artwork'
import { CardGallery } from './CardGallery'
import './Polvora.css'

export function Polvora(){
  const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[visible,setVisible]=useState(!document.hidden)
  const [selected,setSelected]=useState<number[]>([0,1,4]),[name,setName]=useState(''),[notice,setNotice]=useState('')
  const touch=useRef<{x:number;y:number}|null>(null),heading=useRef<HTMLHeadingElement>(null)
  const scene=scenes[index],last=index===scenes.length-1,pledge=scene.id==='pledge',motion=!paused&&!reduced&&visible
  function move(n:number){if(n<0||n>=scenes.length)return;if(n===scenes.length-1&&!selected.length){setNotice('Selecciona al menos un compromiso.');return}setNotice('');setIndex(n)}
  useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setReduced(m.matches),vis=()=>setVisible(!document.hidden);m.addEventListener('change',change);document.addEventListener('visibilitychange',vis);return()=>{m.removeEventListener('change',change);document.removeEventListener('visibilitychange',vis)}},[])
  useEffect(()=>{heading.current?.focus({preventScroll:true});const next=scenes[index+1];if(next){const i=new Image();i.src=imagePath(next.image)}},[index])
  function toggle(n:number){setNotice('');setSelected(old=>old.includes(n)?old.filter(x=>x!==n):old.length<3?[...old,n]:old)}
  function shuffle(){const ids=[...commitments.keys()];for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}setSelected(ids.slice(0,3));setNotice('')}
  return <main className="polvora" data-motion={motion?'on':'off'} data-pol-scene={scene.id} style={{'--pol-bg':scene.color,'--pol-ink':scene.ink,'--pol-accent':scene.highlight} as CSSProperties}
    onTouchStart={e=>{if((e.target as Element).closest('button,input,a,.pol-gallery'))return;touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}}
    onTouchEnd={e=>{if(!touch.current)return;const dy=e.changedTouches[0].clientY-touch.current.y,dx=e.changedTouches[0].clientX-touch.current.x;touch.current=null;if(Math.abs(dy)>80&&Math.abs(dy)>Math.abs(dx)*1.5){if(dy<0&&!pledge&&!last)move(index+1);else if(dy>0)move(index-1)}}}>
    <AmbientField/>
    <header className="pol-header"><a href="/" aria-label="Volver a las experiencias"><ArrowLeft/></a><span>Gachetá <b>·</b> Cultura ciudadana</span><button disabled={reduced} aria-label={paused?'Activar animaciones':'Pausar animaciones'} onClick={()=>setPaused(v=>!v)}>{paused||reduced?<Play/>:<Pause/>}</button></header>
    <section className={'pol-content '+(pledge?'pol-pledge':last?'pol-final':'')} key={scene.id}>
      {last?<CardGallery name={name} selected={selected} onNotice={setNotice}/>:<Artwork scene={scene.id} image={scene.image}/>}
      <div className="pol-copy"><span className="pol-tag">{scene.tag}</span><h1 ref={heading} tabIndex={-1}><span>{scene.title}</span> <em>{scene.accent}</em></h1><p>{scene.body}</p>
      {scene.items.length>0&&<ul>{scene.items.map(item=><li key={item}><Check size={19}/><span>{item}</span></li>)}</ul>}
      {pledge&&<><div className="pol-choices">{commitments.map((item,i)=><button key={item} aria-pressed={selected.includes(i)} disabled={selected.length===3&&!selected.includes(i)} onClick={()=>toggle(i)}>{selected.includes(i)?<Check size={17}/>:<span className="pol-plus">+</span>}{item}</button>)}</div><button className="pol-secondary" onClick={shuffle}><Shuffle size={17}/> Elegir tres al azar</button><label className="pol-name">Nombre (opcional)<input value={name} maxLength={45} onChange={e=>setName(e.target.value)} placeholder="También puedes participar de forma anónima"/></label></>}
      {scene.id==='welcome'&&<InstitutionalLogos/>}
      {last&&<><div className="pol-final-message">{selected.map(i=><p key={i}><Check size={18}/>{commitments[i]}</p>)}</div><button className="pol-secondary" onClick={()=>move(7)}>Cambiar mis compromisos</button></>}
      <p className="pol-notice" role="status">{notice}</p></div>
    </section>
    <footer className="pol-footer"><div className="pol-nav"><button disabled={index===0} aria-label="Escena anterior" onClick={()=>move(index-1)}><ArrowLeft size={20}/></button>{last?<button className="pol-next" onClick={()=>move(0)}><RotateCcw size={19}/> Volver al inicio</button>:<button className="pol-next" onClick={()=>move(index+1)}>{pledge?'Crea tu tarjeta':'Continuar recorrido'}<ArrowRight size={20}/></button>}</div><nav aria-label="Escenas">{scenes.map((s,i)=><button key={s.id} aria-label={s.tag} aria-current={i===index?'step':undefined} onClick={()=>move(i)}/>)}</nav></footer>
  </main>
}
