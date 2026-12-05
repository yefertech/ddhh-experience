import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react'
import { DonCivico } from './components/DonCivico'
import { WelcomeArtwork, DignityArtwork, CampaignMark } from './artwork/ExperienceArtwork'
import './App.css'

type Scene = 'welcome' | 'intro'

function useMotionPreference() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(() => !document.hidden)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setReduced(media.matches)
    const visibility = () => setVisible(!document.hidden)
    media.addEventListener('change', change)
    document.addEventListener('visibilitychange', visibility)
    change()
    visibility()
    return () => {
      media.removeEventListener('change', change)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])
  return { reduced, visible }
}

export default function App() {
  const [scene, setScene] = useState<Scene>('welcome')
  const [paused, setPaused] = useState(false)
  const [replay, setReplay] = useState(0)
  const { reduced, visible } = useMotionPreference()
  const stage = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const changed = useRef(false)
  const activeMotion = !paused && !reduced
  const go = useCallback((next: Scene) => {
    if (next === scene) return
    changed.current = true
    setScene(next)
  }, [scene])

  useEffect(() => {
    if (changed.current) {
      heading.current?.focus({ preventScroll: true })
      changed.current = false
    }
  }, [scene])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat) return
      if (event.target instanceof HTMLElement && event.target.closest('button, a, input, textarea, select, [contenteditable]')) return
      if (event.key === 'ArrowRight' && scene === 'welcome') { event.preventDefault(); go('intro') }
      if (event.key === 'ArrowLeft' && scene === 'intro') { event.preventDefault(); go('welcome') }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [scene, go])

  const touchStart = useRef<{ x: number; y: number } | null>(null)
  function pointerDown(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'touch' && !(event.target as Element).closest('button, a')) {
      touchStart.current = { x: event.clientX, y: event.clientY }
    }
  }
  function pointerUp(event: PointerEvent<HTMLElement>) {
    const start = touchStart.current
    touchStart.current = null
    if (!start || event.pointerType !== 'touch') return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && scene === 'welcome') go('intro')
      if (dx > 0 && scene === 'intro') go('welcome')
    }
  }
  function pointerMove(event: PointerEvent<HTMLElement>) {
    if (!activeMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    stage.current?.style.setProperty('--pointer-x', ((event.clientX - rect.left) / rect.width - .5).toFixed(3))
    stage.current?.style.setProperty('--pointer-y', ((event.clientY - rect.top) / rect.height - .5).toFixed(3))
  }
  function resetPointer() {
    stage.current?.style.setProperty('--pointer-x', '0')
    stage.current?.style.setProperty('--pointer-y', '0')
  }
  useEffect(() => {
    if (!activeMotion) resetPointer()
  }, [activeMotion])

  const welcome = scene === 'welcome'
  return (
    <main ref={stage} className="experience" data-scene={scene}
      data-motion={activeMotion ? 'on' : 'off'} data-visible={visible}
      onPointerMove={pointerMove} onPointerLeave={resetPointer}
      onPointerDown={pointerDown} onPointerUp={pointerUp}
      onPointerCancel={() => { touchStart.current = null }}>
      <div className="experience-texture" aria-hidden="true" />
      <header className="experience-header">
        <div className="institution">
          <CampaignMark />
          <div><strong>Alcaldía Municipal de Gachetá</strong><span>Secretaría de Gobierno y Desarrollo Institucional</span></div>
        </div>
        <div className="header-controls">
          <span className="edition">EDICIÓN <b>2026</b></span>
          <button className="icon-control" type="button"
            onClick={() => setPaused(value => !value)} disabled={reduced}
            aria-label={reduced ? 'Movimiento reducido por preferencia del dispositivo' : paused ? 'Activar animaciones' : 'Pausar animaciones'}
            aria-pressed={paused || reduced} title={paused ? 'Activar animaciones' : 'Pausar animaciones'}>
            {paused || reduced ? <Play size={17} /> : <Pause size={17} />}
          </button>
        </div>
      </header>

      <section key={scene + replay} className="scene" aria-labelledby="scene-heading">
        <div className="scene-copy">
          <div className="eyebrow reveal" style={{ '--delay': '60ms' } as CSSProperties}>
            <span className="eyebrow-dot" />{welcome ? '10 DE DICIEMBRE · 2026' : '10 DE DICIEMBRE · 1948'}
          </div>
          {welcome ? <>
            <p className="scene-label reveal" style={{ '--delay': '150ms' } as CSSProperties}>Día Internacional de los Derechos Humanos</p>
            <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline">
              <span className="word-mask"><span style={{ '--delay': '180ms' } as CSSProperties}>Diferentes</span></span>
              <span className="word-mask"><span style={{ '--delay': '260ms' } as CSSProperties}>historias.</span></span>
              <span className="word-mask accent"><span style={{ '--delay': '340ms' } as CSSProperties}>Los mismos</span></span>
              <span className="word-mask accent"><span style={{ '--delay': '420ms' } as CSSProperties}>derechos.</span></span>
            </h1>
            <p className="scene-description reveal" style={{ '--delay': '560ms' } as CSSProperties}>En Gachetá, la dignidad, el respeto y la igualdad nos unen. Don Cívico te invita a descubrir tus derechos.</p>
          </> : <>
            <p className="scene-label reveal" style={{ '--delay': '150ms' } as CSSProperties}>Una declaración que nos une</p>
            <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline intro-headline">
              <span className="word-mask"><span style={{ '--delay': '180ms' } as CSSProperties}>Libres.</span></span>
              <span className="word-mask accent"><span style={{ '--delay': '270ms' } as CSSProperties}>Iguales.</span></span>
              <span className="word-mask"><span style={{ '--delay': '360ms' } as CSSProperties}>Dignos.</span></span>
            </h1>
            <p className="scene-description reveal" style={{ '--delay': '500ms' } as CSSProperties}>Todos los seres humanos nacen libres e iguales en dignidad y derechos.</p>
            <p className="article-label reveal" style={{ '--delay': '580ms' } as CSSProperties}>Artículo 1 · Declaración Universal de los Derechos Humanos</p>
          </>}
          <div className="scene-action reveal" style={{ '--delay': '670ms' } as CSSProperties}>
            <button className="primary-action" type="button" onClick={() => go(welcome ? 'intro' : 'welcome')}>
              {!welcome && <ArrowLeft size={20} aria-hidden="true" />}
              <span>{welcome ? 'Comenzar experiencia' : 'Volver al inicio'}</span>
              {welcome && <ArrowRight className="action-arrow" size={22} aria-hidden="true" />}
            </button>
            <span className="action-hint">{welcome ? 'Un recorrido por lo que nos une' : 'El inicio de nuestra historia'}</span>
          </div>
        </div>
        <div className="scene-art" aria-hidden="true">
          {welcome ? <><WelcomeArtwork /><div className="mascot-frame"><DonCivico id="bienvenida" priority decorative /></div><span className="art-caption"><span /> CON DON CÍVICO</span></> : <DignityArtwork />}
        </div>
      </section>

      <footer className="experience-footer">
        <div className="footer-brand"><span className="brand-stripes" aria-hidden="true"><i /><i /><i /></span><span>EL PODER ES PARA SERVIR</span></div>
        <nav className="scene-nav" aria-label="Escenas de la experiencia">
          <button type="button" className="scene-dot" aria-label="Bienvenida" aria-current={welcome ? 'step' : undefined} onClick={() => go('welcome')}><span /></button>
          <button type="button" className="scene-dot" aria-label="Introducción" aria-current={!welcome ? 'step' : undefined} onClick={() => go('intro')}><span /></button>
          <span className="scene-count" aria-hidden="true">{welcome ? '01' : '02'} <small>/ 02</small></span>
        </nav>
        <button className="replay-control" type="button" onClick={() => { setReplay(value => value + 1); setPaused(false) }} disabled={reduced} aria-label="Repetir animación de esta escena" title="Repetir animación">
          <RotateCcw size={15} aria-hidden="true" /><span>Repetir</span>
        </button>
      </footer>
    </main>
  )
}
