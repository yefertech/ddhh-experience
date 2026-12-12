import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, Check, Pause, Play, Share2, Download, Shuffle, RotateCcw } from 'lucide-react'
import { AmbientField } from '../artwork/AmbientField'
import { scenes, commitments } from './content'
import './Polvora.css'

const base=import.meta.env.BASE_URL
const imagePath=(id:string)=>base+'assets/polvora/'+id+'.webp'
const fallback=base+'assets/polvora/respaldo.svg'
function Artwork({id}:{id:string}){
  return <div className="pol-art"><svg viewBox="0 0 400 400" aria-hidden="true">
    <circle cx="200" cy="200" r="143" fill="var(--pol-accent)" opacity=".78"/>
    {[0,1,2,3,4].map(i=><ellipse key={i} cx="200" cy="200" rx={168+i*4} ry={119+i*8} transform={'rotate('+(-27+i*14)+' 200 200)'} stroke="currentColor" fill="none" opacity=".22" strokeDasharray={i%2?'2 7':undefined}/>)}
    <path d="M342 48l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z" fill="currentColor" opacity=".75"/>
    <path d="M56 293l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z" fill="currentColor" opacity=".55"/>
  </svg><img key={id} src={imagePath(id)} alt="Ilustración de la campaña de prevención" onError={e=>{if(!e.currentTarget.dataset.fallback){e.currentTarget.dataset.fallback='1';e.currentTarget.src=fallback}}}/></div>
}
export function Polvora(){
  const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[visible,setVisible]=useState(!document.hidden)
  const [selected,setSelected]=useState<number[]>([0,1,4]),[name,setName]=useState(''),[notice,setNotice]=useState('')
  const touch=useRef<{x:number;y:number}|null>(null),heading=useRef<HTMLHeadingElement>(null)
  const scene=scenes[index],last=index===scenes.length-1,pledge=scene.id==='pledge',motion=!paused&&!reduced&&visible
  function move(n:number){if(n<0||n>=scenes.length)return;if(n===scenes.length-1&&!selected.length){setNotice('Selecciona al menos un compromiso.');return}setNotice('');setIndex(n)}
  useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setReduced(m.matches),vis=()=>setVisible(!document.hidden);m.addEventListener('change',change);document.addEventListener('visibilitychange',vis);return()=>{m.removeEventListener('change',change);document.removeEventListener('visibilitychange',vis)}},[])
  useEffect(()=>{heading.current?.focus({preventScroll:true})},[index])
  function toggle(n:number){setNotice('');setSelected(old=>old.includes(n)?old.filter(x=>x!==n):old.length<3?[...old,n]:old)}
  function shuffle(){setSelected([...commitments.keys()].sort(()=>Math.random()-.5).slice(0,3));setNotice('')}
  const message=()=>[name.trim()?name.trim()+' se compromete a celebrar sin pólvora.':'Me comprometo a celebrar sin pólvora.',...selected.map(n=>'✓ '+commitments[n]),'#GachetaSinPolvora'].join('\n')
  async function share(){try{if(navigator.share)await navigator.share({title:'Celebra sin pólvora',text:message(),url:location.href});else{await navigator.clipboard.writeText(message()+'\n'+location.href);setNotice('Mensaje copiado.')}}catch{setNotice('No se completó la acción. Puedes descargar tu compromiso.')}}
  async function download(){
    try{
      await document.fonts.ready
      const c=document.createElement('canvas');c.width=1080;c.height=1350;const ctx=c.getContext('2d');if(!ctx)return
      ctx.fillStyle='#57332d';ctx.fillRect(0,0,1080,1350)
      const glow=ctx.createRadialGradient(540,430,0,540,430,480);glow.addColorStop(0,'#a66b44');glow.addColorStop(1,'#57332d');ctx.fillStyle=glow;ctx.fillRect(0,0,1080,950)
      ctx.textAlign='center';ctx.fillStyle='#fff4df';ctx.font='bold 43px Manrope, sans-serif';ctx.fillText('GACHETÁ · CELEBRA SIN PÓLVORA',540,85)
      const img=new Image();img.src=imagePath('familia');try{await img.decode()}catch{img.src=fallback;await img.decode()}
      const s=Math.min(780/img.width,620/img.height);ctx.drawImage(img,540-img.width*s/2,120,img.width*s,img.height*s)
      ctx.fillStyle='#f6f0dd';ctx.fillRect(55,760,970,510)
      ctx.fillStyle='#57332d';ctx.font='bold 54px Manrope, sans-serif';ctx.fillText('Mi compromiso',540,837)
      ctx.font='bold 34px Manrope, sans-serif';ctx.fillText(name.trim().slice(0,45)||'Gachetá sin pólvora',540,900)
      ctx.textAlign='left';ctx.font='30px Manrope, sans-serif'
      selected.forEach((n,i)=>ctx.fillText('✓ '+commitments[n],95,975+i*73,890))
      ctx.textAlign='center';ctx.font='bold 29px Manrope, sans-serif';ctx.fillText('#GachetaSinPolvora',540,1220)
      c.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Gacheta-sin-polvora.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);setNotice('Descarga iniciada.')},'image/png')
    }catch{setNotice('No se pudo generar la tarjeta.')}
  }
  return <main className="polvora" data-motion={motion?'on':'off'} data-pol-scene={scene.id} style={{'--pol-bg':scene.color,'--pol-ink':scene.ink,'--pol-accent':scene.highlight} as CSSProperties}
    onTouchStart={e=>{if((e.target as Element).closest('button,input,a'))return;touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}}
    onTouchEnd={e=>{if(!touch.current)return;const dy=e.changedTouches[0].clientY-touch.current.y,dx=e.changedTouches[0].clientX-touch.current.x;touch.current=null;if(Math.abs(dy)>80&&Math.abs(dy)>Math.abs(dx)*1.5){if(dy<0&&!pledge&&!last)move(index+1);else if(dy>0)move(index-1)}}}>
    <AmbientField/>
    <header className="pol-header"><a href="/" aria-label="Volver a las experiencias"><ArrowLeft/></a><span>Gachetá <b>·</b> Cultura ciudadana</span><button disabled={reduced} aria-label={paused?'Activar animaciones':'Pausar animaciones'} onClick={()=>setPaused(v=>!v)}>{paused||reduced?<Play/>:<Pause/>}</button></header>
    <section className={'pol-content '+(pledge?'pol-pledge':last?'pol-final':'')} key={scene.id}>
      <Artwork id={scene.image}/>
      <div className="pol-copy"><span className="pol-tag">{scene.tag}</span><h1 ref={heading} tabIndex={-1}>{scene.title} <em>{scene.accent}</em></h1><p>{scene.body}</p>
      {scene.items.length>0&&<ul>{scene.items.map(item=><li key={item}><Check size={19}/><span>{item}</span></li>)}</ul>}
      {pledge&&<><div className="pol-choices">{commitments.map((item,i)=><button key={item} aria-pressed={selected.includes(i)} disabled={selected.length===3&&!selected.includes(i)} onClick={()=>toggle(i)}>{selected.includes(i)?<Check size={17}/>:<span className="pol-plus">+</span>}{item}</button>)}</div><button className="pol-secondary" onClick={shuffle}><Shuffle size={17}/> Elegir tres al azar</button><label className="pol-name">Nombre (opcional)<input value={name} maxLength={45} onChange={e=>setName(e.target.value)} placeholder="También puedes participar de forma anónima"/></label></>}
      {last&&<><div className="pol-ticket"><strong>{name.trim()||'Mi compromiso'}</strong>{selected.map(i=><p key={i}><Check size={17}/>{commitments[i]}</p>)}</div><div className="pol-actions"><button onClick={download}><Download size={18}/> Descargar PNG</button><button onClick={share}><Share2 size={18}/> Compartir</button></div></>}
      <p className="pol-notice" role="status">{notice}</p></div>
    </section>
    <footer className="pol-footer"><div className="pol-nav"><button disabled={index===0} aria-label="Escena anterior" onClick={()=>move(index-1)}><ArrowLeft size={20}/></button>{last?<button className="pol-next" onClick={()=>move(0)}><RotateCcw size={19}/> Volver al inicio</button>:<button className="pol-next" onClick={()=>move(index+1)}>{pledge?'Crea tu tarjeta':'Continuar recorrido'}<ArrowRight size={20}/></button>}</div><nav aria-label="Escenas">{scenes.map((s,i)=><button key={s.id} aria-label={s.tag} aria-current={i===index?'step':undefined} onClick={()=>move(i)}/>)}</nav></footer>
  </main>
}
