import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { ArrowDown, ArrowUp, Pause, Play } from 'lucide-react'
import { DonCivico } from './components/DonCivico'
import { WelcomeArtwork, DignityArtwork } from './artwork/ExperienceArtwork'
import { AmbientField } from './artwork/AmbientField'
import { OpeningCurtain } from './experience/OpeningCurtain'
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
  const [opening, setOpening] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const finishOpening = useCallback(() => setOpening(false), [])
  const { reduced, visible } = useMotionPreference()
  const stage = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const changed = useRef(false)
  const wheelState = useRef({ sum: 0, last: 0, lockUntil: 0 })
  const activeMotion = !paused && !reduced
  useEffect(() => {
    if (reduced) finishOpening()
  }, [reduced, finishOpening])
  const go = useCallback((next: Scene) => {
    if (opening || next === scene) return
    changed.current = true
    setScene(next)
  }, [scene, opening])

  useEffect(() => {
    if (changed.current) {
      heading.current?.focus({ preventScroll: true })
      changed.current = false
    }
  }, [scene])

  useLayoutEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (opening) {
        if (event.key === 'Escape') { event.preventDefault(); finishOpening() }
        return
      }
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat) return
      if (event.target instanceof HTMLElement && event.target.closest('button, a, input, textarea, select, [contenteditable]')) return
      if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(event.key) && scene === 'welcome') { event.preventDefault(); go('intro') }
      if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key) && scene === 'intro') { event.preventDefault(); go('welcome') }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [scene, go, opening, finishOpening])

  // Una rueda o gesto del trackpad cambia de escena, no desplaza el documento.
  // En tamaños extremos se conserva el desplazamiento nativo para accesibilidad.
  useLayoutEffect(() => {
    const element = stage.current
    if (!element) return
    const onWheel = (event: WheelEvent) => {
      if (opening) return
      if (event.ctrlKey || event.metaKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      if (document.documentElement.scrollHeight > window.innerHeight + 2) return
      event.preventDefault()
      const now = performance.now()
      const state = wheelState.current
      if (now - state.last > 180) state.sum = 0
      state.last = now
      if (now < state.lockUntil) { state.sum = 0; return }
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1)
      if (Math.sign(delta) !== Math.sign(state.sum)) state.sum = 0
      state.sum += delta
      if (Math.abs(state.sum) < 65) return
      const next = state.sum > 0 ? 'intro' : 'welcome'
      state.sum = 0
      if (next !== scene) {
        state.lockUntil = now + 850
        go(next)
      }
    }
    element.addEventListener('wheel', onWheel, { passive: false })
    return () => element.removeEventListener('wheel', onWheel)
  }, [scene, go, opening])

  const touchStart = useRef<{ x: number; y: number; id: number } | null>(null)
  function pointerDown(event: PointerEvent<HTMLElement>) {
    if (opening || event.pointerType !== 'touch') return
    if (!event.isPrimary) { touchStart.current = null; return }
    if (document.documentElement.scrollHeight > window.innerHeight + 2) return
    if (!(event.target as Element).closest('button, a')) {
      touchStart.current = { x: event.clientX, y: event.clientY, id: event.pointerId }
    }
  }
  function pointerUp(event: PointerEvent<HTMLElement>) {
    const start = touchStart.current
    touchStart.current = null
    if (!start || event.pointerType !== 'touch' || event.pointerId !== start.id) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dy) > 52 && Math.abs(dy) > Math.abs(dx) * 1.25) {
      if (dy < 0 && scene === 'welcome') go('intro')
      if (dy > 0 && scene === 'intro') go('welcome')
    }
  }
  function pointerMove(event: PointerEvent<HTMLElement>) {
    if (opening || !activeMotion || event.pointerType !== 'mouse') return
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
      data-motion={activeMotion ? 'on' : 'off'} data-visible={visible} data-opening={opening}
      onPointerMove={pointerMove} onPointerLeave={resetPointer}
      onPointerDown={pointerDown} onPointerUp={pointerUp}
      onPointerCancel={() => { touchStart.current = null }}>
      <AmbientField />
      <div className="experience-texture" aria-hidden="true" />
      <header className="experience-header" inert={opening}>
        <div className="header-controls">
          <button className="icon-control" type="button"
            onClick={() => setPaused(value => !value)} disabled={reduced}
            aria-label={reduced ? 'Movimiento reducido por preferencia del dispositivo' : paused ? 'Activar animaciones' : 'Pausar animaciones'}
            aria-pressed={paused || reduced} title={paused ? 'Activar animaciones' : 'Pausar animaciones'}>
            {paused || reduced ? <Play size={17} /> : <Pause size={17} />}
          </button>
        </div>
      </header>

      <section key={scene} className="scene" aria-labelledby="scene-heading" inert={opening}>
        <div className="scene-copy">
          <div className="eyebrow reveal" style={{ '--delay': '60ms' } as CSSProperties}>
            <span className="eyebrow-dot" />{welcome ? '10 DE DICIEMBRE · 2026' : '10 DE DICIEMBRE · 1948'}
          </div>
          {welcome ? <>
            <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline welcome-headline">
              <span className="word-mask"><span style={{ '--delay': '180ms' } as CSSProperties}>Te damos la</span></span>
              <span className="word-mask"><span style={{ '--delay': '280ms' } as CSSProperties}>bienvenida al</span></span>
              <span className="word-mask accent"><span style={{ '--delay': '380ms' } as CSSProperties}>Día de los</span></span>
              <span className="word-mask accent"><span style={{ '--delay': '480ms' } as CSSProperties}>Derechos</span></span>
              <span className="word-mask accent"><span style={{ '--delay': '580ms' } as CSSProperties}>Humanos.</span></span>
            </h1>
            <p className="welcome-message reveal" style={{ '--delay': '690ms' } as CSSProperties}>Diferentes historias. Los mismos derechos.</p>
            <p className="scene-description reveal" style={{ '--delay': '790ms' } as CSSProperties}>Desde Gachetá, descubre junto a Don Cívico los derechos que nos unen.</p>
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
        </div>
        <div className="scene-art" aria-hidden="true">
          {welcome ? <><WelcomeArtwork /><div className="mascot-frame"><DonCivico id="bienvenida" priority decorative /></div></> : <DignityArtwork />}
        </div>
      </section>

      <footer className="experience-footer" inert={opening}>
        <button className="direction-control primary-action" type="button"
          aria-label={welcome ? 'Continuar a la introducción' : 'Volver al inicio'}
          onClick={() => go(welcome ? 'intro' : 'welcome')}>
          <span className="direction-icon">{welcome ? <ArrowDown size={26} strokeWidth={1.8} aria-hidden="true" /> : <ArrowUp size={26} strokeWidth={1.8} aria-hidden="true" />}</span>
        </button>
        <nav className="scene-nav" aria-label="Escenas de la experiencia">
          <button type="button" className="scene-dot" aria-label="Bienvenida" aria-current={welcome ? 'step' : undefined} onClick={() => go('welcome')}><span /></button>
          <button type="button" className="scene-dot" aria-label="Introducción" aria-current={!welcome ? 'step' : undefined} onClick={() => go('intro')}><span /></button>
        </nav>
      </footer>
      {opening && <OpeningCurtain visible={visible} onComplete={finishOpening} />}
    </main>
  )
}
