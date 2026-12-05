import { useLayoutEffect, useRef, useEffect } from 'react'
import type { CSSProperties, RefObject, KeyboardEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { DonCivico } from '../components/DonCivico'
import { rights } from '../content/rights'
import { RightsArtwork } from './RightsArtwork'
import './RightsScene.css'

export function rightsPalette(index: number): CSSProperties {
  const right = rights[index] ?? rights[0]
  return { '--surface':right.background, '--ink':right.foreground, '--accent':right.foreground, '--muted':'color-mix(in srgb, '+right.foreground+' 88%, #1c2630)', '--right-light':right.light, '--right-color':right.accent, '--right-gold':'#fae1a0', '--right-cool':'#86b6a8' } as CSSProperties
}

type Props = { heading: RefObject<HTMLHeadingElement | null>; index: number; onIndex: (index: number) => void; activeMotion: boolean }
export function RightsScene({ heading, index, onIndex, activeMotion }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const current = useRef(index)
  const initialIndex = useRef(index)
  const intended = useRef(index)
  const wheel = useRef({ sum:0, last:0, lock:0 })
  const limit = rights.length - 1

  function offset(i: number) {
    const el = track.current
    if (!el) return 0
    const first = el.children[0] as HTMLElement
    const item = el.children[i] as HTMLElement
    return item.offsetLeft - first.offsetLeft
  }
  function go(i: number) {
    const next = Math.max(0, Math.min(limit, i))
    intended.current = next
    track.current?.scrollTo({ left:offset(next), behavior:activeMotion ? 'smooth' : 'instant' })
  }
  function sync() {
    const el = track.current
    if (!el) return
    let nearest = 0
    let distance = Infinity
    for (let i=0;i<rights.length;i++) {
      const delta = Math.abs(offset(i)-el.scrollLeft)
      if (delta < distance) { distance=delta; nearest=i }
    }
    if (nearest !== current.current) {
      current.current=nearest
      onIndex(nearest)
    }
    if (distance < 2) intended.current=nearest
  }

  // Restaurar la posición al volver a la escena, incluso si cambia el tamaño.
  useLayoutEffect(() => {
    const el = track.current
    if (!el) return
    el.scrollLeft = offset(initialIndex.current)
    const observer = new ResizeObserver(() => { el.scrollLeft = offset(current.current) })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // En el carril, la rueda vertical de un ratón también permite explorar.
  // Trackpad horizontal y gesto táctil conservan scroll nativo y snap.
  useEffect(() => {
    const el = track.current
    if (!el) return
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
      event.preventDefault()
      const now = performance.now()
      const w = wheel.current
      if (now-w.last>180) w.sum=0
      w.last=now
      if (now<w.lock) return
      const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?el.clientWidth:1)
      if (Math.sign(delta)!==Math.sign(w.sum)) w.sum=0
      w.sum+=delta
      if (Math.abs(w.sum)<55) return
      const next=Math.max(0,Math.min(limit,current.current+(w.sum>0?1:-1)))
      w.sum=0
      w.lock=now+600
      intended.current=next
      el.scrollTo({left:offset(next),behavior:activeMotion?'smooth':'instant'})
    }
    el.addEventListener('wheel',onWheel,{passive:false})
    return ()=>el.removeEventListener('wheel',onWheel)
  }, [activeMotion,limit])

  function keyboard(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const next=event.key==='ArrowRight'?index+1:event.key==='ArrowLeft'?index-1:event.key==='Home'?0:event.key==='End'?limit:null
    if (next===null) return
    event.preventDefault()
    go(next)
  }

  return (
    <div className="rights-experience" onKeyDown={keyboard} data-right-index={index}>
      <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline rights-headline">
        <span className="word-mask"><span>Conoce tus derechos.</span></span>
      </h1>
      <div className="rights-track" ref={track} onScroll={sync} tabIndex={0} role="region" aria-label="Exploración horizontal de los once derechos">
        {rights.map((right,i)=><article key={right.id} className="right-world" data-right={right.id} data-motif={right.motif} data-active={i===index} aria-hidden={i!==index} style={{ '--world-bg':right.background, '--world-ink':right.foreground, '--world-accent':right.accent, '--world-light':right.light } as CSSProperties}>
          <div className="right-world-art" aria-hidden="true">
            <RightsArtwork right={right}/>
            <div className="rights-character"><DonCivico id={right.id} priority={Math.abs(i-index)<=1} decorative/></div>
          </div>
          <div className="right-world-copy">
            <h2 className="rights-title"><span className="rights-title-prefix">Derecho {right.title.startsWith('Derecho a una')?'a una':'a la'}</span><span className="rights-title-main">{right.short}</span></h2>
            <p className="rights-message">{right.message}</p>
            <p className="scene-description rights-description">{right.description}</p>
          </div>
        </article>)}
      </div>
      <div className="rights-controls">
        <button type="button" className="rights-arrow" disabled={index===0} aria-label="Derecho anterior" onClick={()=>go(index-1)}><ArrowLeft size={22} strokeWidth={1.8}/></button>
        <div className="rights-guide">
          <div className="rights-progress" aria-hidden="true">{rights.map((right,i)=><span key={right.id} data-passed={i<=index} data-current={i===index}/>)}</div>
          <span className="rights-hint">{index===limit?'Los derechos nos pertenecen a todos.':'Desliza para descubrir'}</span>
        </div>
        <button type="button" className="rights-arrow" disabled={index===limit} aria-label="Siguiente derecho" onClick={()=>go(index+1)}><ArrowRight size={22} strokeWidth={1.8}/></button>
      </div>
      <span className="rights-live" role="status" aria-live="polite">{rights[index].title}</span>
    </div>
  )
}
