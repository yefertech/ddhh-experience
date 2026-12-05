import { useLayoutEffect, useRef } from 'react'
import type { CSSProperties, RefObject } from 'react'
import './HistoryScene.css'

const timing = (ms: number): CSSProperties => ({ '--history-delay': ms + 'ms' } as CSSProperties)

// Una sola cronología narrativa. El contador no provoca renderizados de React
// por fotograma, y conserva el tiempo transcurrido al ocultar la pestaña.
function Years({ activeMotion, visible }: { activeMotion: boolean; visible: boolean }) {
  const value = useRef<HTMLSpanElement>(null)
  const elapsed = useRef(0)
  const wasAnimating = useRef(false)
  useLayoutEffect(() => {
    const element = value.current
    if (!element) return
    if (!activeMotion) {
      elapsed.current = 0
      wasAnimating.current = false
      element.textContent = '78'
      return
    }
    if (!wasAnimating.current) {
      elapsed.current = 0
      wasAnimating.current = true
      element.textContent = '0'
    }
    if (!visible || elapsed.current >= 2350) return
    let frame = 0
    let last = performance.now()
    let displayed = -1
    function tick(now: number) {
      elapsed.current += Math.min(64, Math.max(0, now - last))
      last = now
      const t = Math.min(1, Math.max(0, (elapsed.current - 600) / 1750))
      const next = Math.round(78 * (1 - Math.pow(1 - t, 2.6)))
      if (next !== displayed && element) {
        element.textContent = String(next)
        displayed = next
      }
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [activeMotion, visible])
  return <span ref={value} className="history-years" data-history-years aria-hidden="true">78</span>
}

type HistoryCopyProps = {
  heading: RefObject<HTMLHeadingElement | null>
  activeMotion: boolean
  visible: boolean
}

export function HistoryCopy({ heading, activeMotion, visible }: HistoryCopyProps) {
  return (
    <div className="scene-copy history-copy">
      <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline history-headline" aria-label="Todo comenzó hace 78 años.">
        <span className="word-mask"><span style={{ '--delay': '230ms' } as CSSProperties}>Todo comenzó</span></span>
        <span className="word-mask"><span style={{ '--delay': '430ms' } as CSSProperties}>hace</span></span>
        <span className="word-mask accent"><span style={{ '--delay': '600ms' } as CSSProperties}><Years activeMotion={activeMotion} visible={visible} /> años.</span></span>
      </h1>
      <p className="scene-description history-copy-line" style={timing(1250)}>
        El <strong>10 de diciembre de 1948</strong>, la Asamblea General de la ONU proclamó la Declaración Universal de los Derechos Humanos.
      </p>
      <p className="scene-description history-copy-line" style={timing(2650)}>
        Sus 30 artículos reconocen derechos y libertades para todas las personas. Por eso conmemoramos esta fecha cada año.
      </p>
    </div>
  )
}

// Arte original, no facsímil de un documento histórico. Las 30 marcas
// representan artículos, no una selección ni una jerarquía entre derechos.
const ticks = Array.from({ length: 27 }, (_, i) => ({
  x: 58 + i * 444 / 26,
  major: i === 0 || i === 26 || i % 5 === 0,
}))
const articles = Array.from({ length: 30 }, (_, i) => ({
  x: 198 + (i % 5) * 33,
  y: 223 + Math.floor(i / 5) * 16,
  number: i + 1,
}))

export function HistoryArtwork() {
  return (
    <svg className="history-artwork" viewBox="0 0 560 480" fill="none" aria-hidden="true">
      <defs>
        <clipPath id="history-disc-clip"><circle cx="280" cy="218" r="188" /></clipPath>
        <clipPath id="history-paper-clip"><path d="M164 70H350L396 116V350H164Z" /></clipPath>
        <linearGradient id="history-paper-fill" x1="164" y1="70" x2="396" y2="350" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff6de"/><stop offset="1" stopColor="#f0e0b5"/>
        </linearGradient>
        <linearGradient id="history-ribbon" x1="58" y1="416" x2="502" y2="416" gradientUnits="userSpaceOnUse">
          <stop stopColor="#b46a49"/><stop offset=".52" stopColor="#e9a15c"/><stop offset="1" stopColor="#214d40"/>
        </linearGradient>
      </defs>
      <g className="history-halo">
        <circle cx="280" cy="218" r="188" fill="#214d40"/>
        <g clipPath="url(#history-disc-clip)">
          <path className="history-land" style={timing(300)} d="M72 287Q159 170 280 291T492 263V430H72Z" fill="#317260"/>
          <path className="history-land" style={timing(510)} d="M72 333Q188 246 310 322T492 309V430H72Z" fill="#a5ba82"/>
          <path className="history-land" style={timing(690)} d="M72 382Q185 306 303 375T492 358V430H72Z" fill="#e0ad57"/>
          <g stroke="#f8e5a7" strokeWidth="1.4" opacity=".45">
            {Array.from({length:7},(_,i)=><path key={i} d={'M74 '+(337+i*9)+'Q185 '+(258+i*9)+' 303 '+(334+i*9)+'T492 '+(320+i*9)} />)}
          </g>
        </g>
      </g>
      <g stroke="#284d40">
        {[198,210,224].map((radius,i)=><circle key={radius} cx="280" cy="218" r={radius} pathLength="1" className="history-draw history-orbit" style={timing(i*110)} strokeWidth={i===0?1.6:1} opacity={.46-i*.09} />)}
      </g>
      {/* El recorrido horizontal se traza, se curva y continúa en la hoja. */}
      <path className="history-draw history-axis" pathLength="1" d="M58 416H502" stroke="url(#history-ribbon)" strokeWidth="5" strokeLinecap="round" style={timing(170)}/>
      {ticks.map(({x,major},i)=><path key={i} className="history-tick" style={timing(260+i*31)} d={'M'+x+' 409V'+(major?393:402)} stroke="#214d40" strokeWidth={major?2.8:1.3} strokeLinecap="round" opacity={major?1:.58}/>)}
      <g className="history-timeline-label" style={timing(300)}>
        <circle cx="58" cy="416" r="7" fill="#a6543c" stroke="#f5e8c8" strokeWidth="2"/>
        <text x="58" y="451" textAnchor="middle" fill="#183e33" fontSize="23" fontWeight="800">1948</text>
      </g>
      <g className="history-timeline-label" style={timing(1050)}>
        <circle cx="502" cy="416" r="7" fill="#214d40" stroke="#f5e8c8" strokeWidth="2"/>
        <text x="502" y="451" textAnchor="middle" fill="#183e33" fontSize="23" fontWeight="800">2026</text>
      </g>
      <path className="history-draw history-connector" pathLength="1" style={timing(1150)} d="M280 416V380Q280 350 250 350H164V70H350L396 116V350H280" stroke="#f6e4af" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      <g className="history-paper" style={timing(1510)}>
        <path d="M176 82H362L408 128V362H176Z" fill="#102f28" opacity=".38"/>
        <path d="M164 70H350L396 116V350H164Z" fill="url(#history-paper-fill)" stroke="#214d40" strokeWidth="2.5" strokeLinejoin="round"/>
        <path className="history-fold" style={timing(1850)} d="M350 70V116H396Z" fill="#d3ac62" stroke="#214d40" strokeWidth="2" strokeLinejoin="round"/>
        <g clipPath="url(#history-paper-clip)">
          <path className="history-draw" pathLength="1" style={timing(1890)} d="M190 131H370M190 208H370" stroke="#214d40" strokeWidth="1.5" opacity=".5"/>
          <text className="history-doc-title" style={timing(1850)} x="190" y="99" fontSize="13" fontWeight="800" letterSpacing="1.2" fill="#214d40"><tspan x="190">DECLARACIÓN</tspan><tspan x="190" dy="17">UNIVERSAL</tspan></text>
          <g className="history-article-total" style={timing(2100)}>
            <text x="190" y="192" fontSize="76" fontWeight="800" letterSpacing="-6" fill="#214d40">30</text>
            <text x="282" y="185" fontSize="20" fontWeight="700" fill="#74432f">artículos</text>
          </g>
          {articles.map(({x,y,number})=><g key={number} className="history-article" data-history-article={number} style={timing(2250+(number-1)*48)}>
            <rect x={x} y={y} width="24" height="9" rx="4.5" fill={number%5===0?'#b86f4e':'#37705b'} />
            <circle cx={x+4.5} cy={y+4.5} r="1.6" fill="#f7e6bf" />
          </g>)}
          <path className="history-draw" pathLength="1" style={timing(3450)} d="M190 328H370" stroke="#214d40" strokeWidth="1.5" opacity=".5"/>
        </g>
      </g>
      <g transform="translate(453 100)">
        <g className="history-spark" style={timing(3270)}>
          <path d="M0 -33L7 -7L33 0L7 7L0 33L-7 7L-33 0L-7 -7Z" fill="#fff6de" stroke="#214d40" strokeWidth="1.4"/>
          <circle r="3" fill="#214d40"/>
        </g>
      </g>
      <g transform="translate(101 286)"><path className="history-spark" style={timing(3470)} d="M0 -18L4 -4L18 0L4 4L0 18L-4 4L-18 0L-4 -4Z" fill="#fff6de"/></g>
      <g className="history-beacon" style={timing(3750)}>
        <circle cx="502" cy="416" r="14" stroke="#214d40" strokeWidth="1.5" opacity=".55"/>
        <circle cx="502" cy="416" r="20" stroke="#214d40" strokeWidth="1" opacity=".24"/>
      </g>
    </svg>
  )
}
