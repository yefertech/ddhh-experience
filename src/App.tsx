import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { Pause, Play, CreditCard, Pencil, QrCode, Volume2, VolumeX, FilePenLine, ArrowLeft } from 'lucide-react'
import { DonCivico } from './components/DonCivico'
import { WelcomeArtwork } from './artwork/ExperienceArtwork'
import { HistoryArtwork, HistoryCopy } from './scenes/HistoryScene'
import { UniversalityArtwork, UniversalityCopy } from './scenes/UniversalityScene'
import { EverydayArtwork, EverydayCopy } from './scenes/EverydayScene'
import { RightsScene, rightsPalette } from './scenes/RightsScene'
import { TerritoryArtwork, TerritoryCopy } from './scenes/TerritoryScene'
import { ParticipationScene } from './scenes/ParticipationScene'
import { type Commitment, emptyCommitment, hasValidCommitment, randomCommitment, shuffledParticipationRights } from './content/commitments'
import { ClosingScene } from './scenes/ClosingScene'
import { AmbientField } from './artwork/AmbientField'
import { OpeningCurtain } from './experience/OpeningCurtain'
import { useSoundscape } from './experience/useSoundscape'
import { JourneyContinue } from './experience/JourneyContinue'
import { readLocal, writeLocal, readJSON, writeJSON } from './experience/localPreferences'
import { rights } from './content/rights'
import { getCommitmentSuggestions } from './content/commitments'
import './App.css'

const PrintQr = lazy(() => import('./components/PrintQr'))
const PrintPact = lazy(() => import('./components/PrintPact'))

// El orden es la única fuente de verdad para botones, teclado, rueda y gestos.
const SCENES = [
  { id: 'welcome', label: 'Bienvenida', nextLabel: 'Continuar a la bienvenida' },
  { id: 'intro', label: 'Historia', nextLabel: 'Continuar a la historia' },
  { id: 'universality', label: 'Universalidad', nextLabel: 'Continuar a la universalidad' },
  { id: 'everyday', label: 'Cotidianidad', nextLabel: 'Continuar a la cotidianidad' },
  { id: 'rights', label: 'Derechos', nextLabel: 'Conocer los derechos' },
  { id: 'territory', label: 'Identidad territorial', nextLabel: 'Continuar a Gachetá' },
  { id: 'participation', label: 'Compromiso personal', nextLabel: 'Elegir mi compromiso' },
  { id: 'closing', label: 'Tarjeta compartible', nextLabel: 'Crea tu tarjeta' },
] as const
type Scene = typeof SCENES[number]['id']

// Fin de la construcción narrativa (no de las órbitas, ayudas ni bucles ambientales).
// Los tiempos incluyen el último trazado o texto de cada coreografía.
const JOURNEY_REVEAL_MS: Record<Exclude<Scene,'welcome'|'participation'|'closing'>,number> = {
  intro:4500, universality:4700, everyday:5350, rights:2450, territory:14700,
}

function adjacent(scene: Scene, direction: number): Scene | undefined {
  return SCENES[SCENES.findIndex(item => item.id === scene) + direction]?.id
}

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

const SIGNATURE_KEY = 'ddhh-gacheta:signature:v1'
const COMMITMENT_KEY='ddhh-gacheta:commitment:v1'
function readCommitment():Commitment|null{
  const raw=readJSON(COMMITMENT_KEY)
  if(!raw||typeof raw!=='object')return null
  const value=raw as Partial<Commitment>
  if(!Array.isArray(value.suggestionIds)||value.suggestionIds.length>3||!value.suggestionIds.every(id=>typeof id==='string')||new Set(value.suggestionIds).size!==value.suggestionIds.length)return null
  if(value.rightId===null&&value.suggestionIds.length===0)return emptyCommitment
  if(!rights.some(right=>right.id===value.rightId))return null
  const result=value as Commitment
  return getCommitmentSuggestions(result).length===result.suggestionIds.length?result:null
}
function readSignature():string|null {
  try {
    const value=readLocal(SIGNATURE_KEY)
    return value===null?null:Array.from(value.trim().replace(/\s+/g,' ')).slice(0,32).join('')
  } catch { return null }
}
export default function App() {
  const [scene, setScene] = useState<Scene>('welcome')
  const [welcomeHint, setWelcomeHint] = useState(true)
  const [rightIndex, setRightIndex] = useState(0)
  const [restoredCommitment]=useState(readCommitment)
  const [commitment, setCommitment] = useState<Commitment>(()=>restoredCommitment??emptyCommitment)
  const [participationRights]=useState(()=>shuffledParticipationRights())
  const participationInitialized=useRef(restoredCommitment!==null)
  useEffect(()=>{if(participationInitialized.current)writeJSON(COMMITMENT_KEY,commitment)},[commitment])
  const [pledgeAttempt,setPledgeAttempt]=useState(0)
  const canPersonalize=hasValidCommitment(commitment)
  const [signature, setSignature] = useState<string | null>(readSignature)
  // null: aún no ha elegido; '': eligió expresamente continuar sin nombre.
  // El dato permanece únicamente en este navegador, incluso tras cerrar la pestaña.
  const changeSignature = useCallback((name:string|null)=>{
    setSignature(name)
    try {
      writeLocal(SIGNATURE_KEY,name)
    } catch { /* El estado React sigue funcionando si el navegador bloquea storage. */ }
  },[])
  const [paused, setPaused] = useState(false)
  const [qrOpen, setQrOpen] = useState(false)
  const [pactOpen,setPactOpen]=useState(false)
  const printOpen=qrOpen||pactOpen
  const pactButton=useRef<HTMLButtonElement>(null)
  const closePact=useCallback(()=>setPactOpen(false),[])
  const qrButton = useRef<HTMLButtonElement>(null)
  const closeQr = useCallback(() => { setQrOpen(false); qrButton.current?.focus({preventScroll:true}) }, [])
  const [opening, setOpening] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const finishOpening = useCallback(() => setOpening(false), [])
  const { reduced, visible } = useMotionPreference()
  const stage = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const changed = useRef(false)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')
  const wheelState = useRef({ sum: 0, last: 0, lockUntil: 0 })
  const activeMotion = !paused && !reduced
  const soundscape = useSoundscape(scene, signature!==null, opening || !visible || printOpen || paused)
  function changeCommitment(next:Commitment){
    if(next.rightId!==commitment.rightId||next.suggestionIds.join('|')!==commitment.suggestionIds.join('|')){
      const cue=next.rightId!==commitment.rightId?(next.rightId?'choose':'remove'):next.suggestionIds.length>commitment.suggestionIds.length?'add':'remove'
      soundscape.feedback(cue)
    }
    setPledgeAttempt(0)
    setCommitment(next)
  }
  useEffect(() => {
    if (reduced) finishOpening()
  }, [reduced, finishOpening])
  // La ayuda empieza tras el telón y no vuelve a interrumpir al regresar.
  useEffect(() => {
    if (opening || scene !== 'welcome' || !welcomeHint) return
    const timer = window.setTimeout(() => setWelcomeHint(false), 6500)
    return () => window.clearTimeout(timer)
  }, [opening, scene, welcomeHint])
  const go = useCallback((next: Scene) => {
    if (opening || printOpen || next === scene) return
    // Primera entrada: ofrecer una propuesta editable sin saltarse su revisión.
    // Incluso un acceso directo al cierre pasa primero por participación.
    if(!participationInitialized.current&&(next==='participation'||next==='closing')){
      participationInitialized.current=true
      setCommitment(randomCommitment(emptyCommitment))
      setPledgeAttempt(0)
      next='participation'
    }
    // Todas las entradas al cierre (botón, navegación, rueda, teclado y gesto)
    // comparten la misma validación; no se puede crear una tarjeta vacía.
    if(next==='closing'&&!canPersonalize){
      setPledgeAttempt(attempt=>attempt+1)
      if(scene==='participation')return
      next='participation'
    }else{
      setPledgeAttempt(0)
    }
    if(next===scene)return
    if (scene === 'welcome') setWelcomeHint(false)
    changed.current = true
    setDirection(SCENES.findIndex(item => item.id === next) > SCENES.findIndex(item => item.id === scene) ? 'forward' : 'back')
    setScene(next)
  }, [scene, opening, printOpen, canPersonalize])

  useEffect(() => {
    if (changed.current) {
      heading.current?.focus({ preventScroll: true })
      changed.current = false
    }
  }, [scene])

  useLayoutEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (printOpen || document.querySelector('dialog[open]')) return
      if (opening) {
        if (event.key === 'Escape') { event.preventDefault(); finishOpening() }
        return
      }
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat) return
      if (scene === 'rights' && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
      if (event.target instanceof HTMLElement && event.target.closest('button, a, input, textarea, select, [contenteditable]')) return
      const step = ['ArrowDown', 'ArrowRight', 'PageDown'].includes(event.key) ? 1
        : ['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key) ? -1 : 0
      if (!step) return
      const next = adjacent(scene, step)
      if (next) { event.preventDefault(); go(next) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [scene, go, opening, finishOpening, printOpen])

  // Una rueda o gesto del trackpad cambia de escena, no desplaza el documento.
  // En tamaños extremos se conserva el desplazamiento nativo para accesibilidad.
  useLayoutEffect(() => {
    const element = stage.current
    if (!element) return
    const onWheel = (event: WheelEvent) => {
      if (opening || printOpen) return
      if (scene === 'closing' && event.target instanceof Element && event.target.closest('.closing-experience')) return
      if (event.target instanceof Element && ((scene === 'rights' && event.target.closest('.rights-track')) || (scene === 'participation' && event.target.closest('.pledge-track')))) return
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
      const next = adjacent(scene, state.sum > 0 ? 1 : -1)
      state.sum = 0
      if (next) {
        state.lockUntil = now + 850
        go(next)
      }
    }
    element.addEventListener('wheel', onWheel, { passive: false })
    return () => element.removeEventListener('wheel', onWheel)
  }, [scene, go, opening, printOpen])

  const touchStart = useRef<{ x: number; y: number; id: number } | null>(null)
  function pointerDown(event: PointerEvent<HTMLElement>) {
    if (opening || printOpen || event.pointerType !== 'touch') return
    if (!event.isPrimary) { touchStart.current = null; return }
    if (document.documentElement.scrollHeight > window.innerHeight + 2) return
    if (!(event.target as Element).closest('button, a, input, textarea, .pledge-track, .closing-experience')) {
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
      const next = adjacent(scene, dy < 0 ? 1 : -1)
      if (next) go(next)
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
  const next = adjacent(scene, 1)
  const previous = adjacent(scene, -1)
  const cardAction = scene === 'participation'
  const nextLabel = SCENES.find(item => item.id === next)?.nextLabel
  const previousLabel = previous === 'welcome' ? 'Volver al inicio' : previous === 'intro' ? 'Volver a la historia' : previous === 'universality' ? 'Volver a la universalidad' : previous === 'everyday' ? 'Volver a la cotidianidad' : previous === 'rights' ? 'Volver a los derechos' : previous === 'territory' ? 'Volver a Gachetá' : 'Cambiar mi derecho'
  return (
    <main ref={stage} className="experience" data-scene={scene} data-direction={direction}
      data-motion={activeMotion ? 'on' : 'off'} data-visible={visible} data-opening={opening}
      style={scene === 'rights' ? rightsPalette(rightIndex) : undefined}
      onPointerMove={pointerMove} onPointerLeave={resetPointer}
      onPointerDown={pointerDown} onPointerUp={pointerUp}
      onPointerCancel={() => { touchStart.current = null }}>
      <AmbientField />
      <div className="experience-texture" aria-hidden="true" />
      <header className="experience-header" inert={opening}>
        <a className="icon-control campaign-back" href="/" aria-label="Volver a las experiencias" title="Volver a las experiencias"><ArrowLeft size={19} strokeWidth={1.7} aria-hidden="true"/></a>
        <div className="header-controls">
          <button ref={pactButton} className="icon-control" type="button" aria-label="Afiche de compromiso" title="Afiche de compromiso" aria-haspopup="dialog" aria-expanded={pactOpen} disabled={qrOpen} onClick={()=>setPactOpen(true)}><FilePenLine size={19} strokeWidth={1.7} aria-hidden="true"/></button>
          <button ref={qrButton} disabled={pactOpen} className="icon-control" type="button" aria-label="QR para imprimir" title="QR para imprimir" aria-haspopup="dialog" aria-expanded={qrOpen} onClick={()=>setQrOpen(true)}><QrCode size={19} strokeWidth={1.7} aria-hidden="true"/></button>
          <button className="icon-control sound-control" type="button" aria-label={soundscape.enabled?'Silenciar paisaje sonoro':'Activar paisaje sonoro'} title={soundscape.failed?'No se pudo iniciar el sonido. Intenta nuevamente.':soundscape.enabled?'Silenciar paisaje sonoro':'Activar paisaje sonoro'} aria-pressed={soundscape.enabled} onClick={soundscape.toggle}>
            {soundscape.enabled?<Volume2 size={19} strokeWidth={1.7} aria-hidden="true"/>:<VolumeX size={19} strokeWidth={1.7} aria-hidden="true"/>}
          </button>
          <button className="icon-control" type="button"
            onClick={() => setPaused(value => !value)} disabled={reduced}
            aria-label={reduced ? 'Movimiento reducido por preferencia del dispositivo' : paused ? 'Activar animaciones' : 'Pausar animaciones'}
            aria-pressed={paused || reduced} title={paused ? 'Activar animaciones' : 'Pausar animaciones'}>
            {paused || reduced ? <Play size={17} /> : <Pause size={17} />}
          </button>
        </div>
      </header>

      <section key={scene} className={scene === 'rights' ? 'scene rights-section' : scene === 'participation' ? 'scene pledge-section' : scene === 'closing' ? 'scene closing-section' : 'scene'} aria-labelledby="scene-heading" inert={opening}>
        {scene === 'rights' ? <RightsScene heading={heading} index={rightIndex} onIndex={setRightIndex} activeMotion={activeMotion} /> : scene === 'participation' ? <ParticipationScene heading={heading} value={commitment} onChange={changeCommitment} activeMotion={activeMotion} validationAttempt={pledgeAttempt} orderedRights={participationRights} /> : scene === 'closing' ? <ClosingScene heading={heading} value={commitment} signature={signature} onSignature={changeSignature} activeMotion={activeMotion&&visible} /> : <>
        {welcome ? <div className="scene-copy">
            <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline welcome-headline">
              <span className="word-mask"><span style={{ '--delay': '180ms' } as CSSProperties}>Te damos la</span></span>
              <span className="word-mask"><span style={{ '--delay': '280ms' } as CSSProperties}>bienvenida al</span></span>
              <span className="word-mask accent"><span style={{ '--delay': '380ms' } as CSSProperties}>Día de los</span></span>
              <span className="word-mask accent"><span style={{ '--delay': '480ms' } as CSSProperties}>Derechos</span></span>
              <span className="word-mask accent"><span style={{ '--delay': '580ms' } as CSSProperties}>Humanos.</span></span>
            </h1>
            <p className="welcome-message reveal" style={{ '--delay': '690ms' } as CSSProperties}>Diferentes historias. Los mismos derechos.</p>
            <p className="scene-description reveal" style={{ '--delay': '790ms' } as CSSProperties}>Desde Gachetá, descubre junto a Don Cívico los derechos que nos unen.</p>
        </div> : scene === 'intro' ? <HistoryCopy heading={heading} activeMotion={activeMotion} visible={visible} /> : scene === 'universality' ? <UniversalityCopy heading={heading} /> : scene === 'everyday' ? <EverydayCopy heading={heading} /> : <TerritoryCopy heading={heading} />}
        <div className="scene-art" aria-hidden="true">
          {welcome ? <><WelcomeArtwork /><div className="mascot-frame"><DonCivico id="bienvenida" priority decorative /></div></> : scene === 'intro' ? <HistoryArtwork /> : scene === 'universality' ? <UniversalityArtwork /> : scene === 'everyday' ? <EverydayArtwork /> : <TerritoryArtwork />}
        </div>
        </>}
      </section>

      <footer className="experience-footer" inert={opening}>
        <div className={welcome ? 'welcome-actions' : 'scene-actions'}>
        {cardAction ? <button className="direction-control primary-action card-action" type="button"
          aria-label="Crea tu tarjeta" aria-describedby={pledgeAttempt>0&&!canPersonalize?'pledge-validation-message':undefined}
          data-step="next" onClick={()=>go('closing')}>
          <span className="direction-icon"><CreditCard size={23} strokeWidth={1.8} aria-hidden="true"/></span>
          <span className="card-action-label">Crea tu tarjeta</span>
        </button> : !welcome && scene !== 'closing' ? <JourneyContinue key={scene} delay={JOURNEY_REVEAL_MS[scene as Exclude<Scene,'welcome'|'participation'|'closing'>]} activeMotion={activeMotion} destination={nextLabel??'Siguiente escena'} onContinue={()=>{if(next)go(next)}}/> : <button className={welcome ? "direction-control primary-action welcome-continue" : "direction-control primary-action change-right-action"} type="button"
          aria-label={welcome ? 'Continuar recorrido' : next ? nextLabel : previousLabel}
          data-step={next ? 'next' : 'previous'}
          onClick={() => { const destination = next ?? previous; if (destination) go(destination) }}>
          <span className="direction-icon" key={welcome ? "swipe" : "edit"}>{welcome ? <svg viewBox="0 0 36 36" className="welcome-swipe-symbol" fill="none" aria-hidden="true">
            <path d="M28 24V5M23.5 9.5L28 5L32.5 9.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" opacity=".8"/>
            <g className="welcome-swipe-finger">
              <circle className="welcome-swipe-ring" cx="13" cy="11" r="6" stroke="currentColor" strokeWidth="1.1" opacity=".35"/>
              <path d="M10 22V11a3 3 0 0 1 6 0v8l2-2a3 3 0 0 1 4 1l3 5c1 3-1 7-4 9H12L5 24a2.5 2.5 0 0 1 4-3l1 1Z" fill="#f9e9ac" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
            </g>
          </svg> : <Pencil size={19} strokeWidth={1.8} aria-hidden="true" />}</span>{welcome && <span className="welcome-continue-label">Continuar recorrido</span>}{scene === "closing" && <span className="card-action-label">Cambiar mi derecho</span>}
        </button>}
        {welcome && <div className="welcome-card-shortcut">
          <span id="welcome-card-hint" className="welcome-card-hint" data-shown={welcomeHint} aria-hidden={!welcomeHint}>
            Clic aquí para ir directo a tu tarjeta.
            <svg viewBox="0 0 12 9" width="12" height="9" fill="none" aria-hidden="true"><path d="M6 1v6M2 4l4 3 4-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </span>
          <button className="welcome-card-button" type="button" aria-label="Crea tu tarjeta" title="Crea tu tarjeta" aria-describedby={welcomeHint?'welcome-card-hint':undefined} onClick={()=>go('participation')}>
            <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
              <rect x="3.5" y="5.5" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="1.6"/>
              <path d="M7 17h8M7 13h5M17 9l1.5 3.5L22 14l-3.5 1.5L17 19l-1.5-3.5L12 14l3.5-1.5L17 9Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              <path className="welcome-card-spark" d="M24 1.5v4M22 3.5h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
          </button>
        </div>}
        </div>
        <nav className="scene-nav" aria-label="Escenas de la experiencia">
          {SCENES.map(item => <button key={item.id} type="button" className="scene-dot" aria-label={item.label} aria-current={scene === item.id ? 'step' : undefined} onClick={() => go(item.id)}><span /></button>)}
        </nav>
      </footer>
      {opening && <OpeningCurtain visible={visible} onComplete={finishOpening} />}
      {qrOpen && <Suspense fallback={<div role="status" style={{position:'fixed',inset:'auto 1rem 1rem',zIndex:10,textAlign:'center',pointerEvents:'none'}}>Preparando QR…</div>}><PrintQr activeMotion={activeMotion} onClose={closeQr}/></Suspense>}
      {pactOpen && <Suspense fallback={<div role="status" style={{position:"fixed",inset:"auto 1rem 1rem",zIndex:10,textAlign:"center",pointerEvents:"none"}}>Preparando afiche…</div>}><PrintPact activeMotion={activeMotion&&visible} onClose={closePact} returnFocus={pactButton}/></Suspense>}
    </main>
  )
}
