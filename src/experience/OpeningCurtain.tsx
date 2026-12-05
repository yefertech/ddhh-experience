import { useEffect } from 'react'
import type { AnimationEvent, CSSProperties } from 'react'
import './OpeningCurtain.css'

type Props = { visible: boolean; onComplete: () => void }
const delay = (ms: number): CSSProperties => ({ '--opening-delay': ms + 'ms' } as CSSProperties)

// La apertura usa dos hojas gráficas opacas. La última hoja es el reloj de
// la secuencia: el contenido no comienza hasta que sale por completo.
export function OpeningCurtain({ visible, onComplete }: Props) {
  useEffect(() => {
    if (!visible) return
    // Respaldo si el motor del navegador no notifica animationend.
    const timer = window.setTimeout(onComplete, 2300)
    return () => window.clearTimeout(timer)
  }, [visible, onComplete])

  function onEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget && event.animationName === 'curtain-final-lift') onComplete()
  }

  return (
    <button className="opening-curtain" type="button" onClick={onComplete}
      aria-label="Omitir animación de apertura" title="Omitir apertura">
      <div className="opening-sheet opening-sheet--gold" onAnimationEnd={onEnd} aria-hidden="true">
        <svg className="opening-wave" viewBox="0 0 1000 120" preserveAspectRatio="none" fill="none">
          <path d="M0 0H1000V34C813 124 675 22 495 77S153 126 0 47Z" fill="#F8D86F" />
          <path d="M0 32C153 111 315 106 495 60S813 107 1000 18" stroke="#153E33" strokeWidth="2" opacity=".4" />
        </svg>
      </div>
      <div className="opening-sheet opening-sheet--green" aria-hidden="true">
        <svg className="opening-wave" viewBox="0 0 1000 120" preserveAspectRatio="none" fill="none">
          <path d="M0 0H1000V23C823 92 690 118 501 56S144 99 0 38Z" fill="#102F28" />
          <path d="M0 26C144 87 312 4 501 44S823 80 1000 11" stroke="#F8D86F" strokeWidth="2" opacity=".7"/>
        </svg>
        <svg className="opening-landscape" viewBox="0 0 800 800" fill="none">
          {Array.from({ length: 16 }, (_, i) => {
            const rx = 93 + i * 22
            const ry = 65 + i * 20
            return <ellipse key={i} cx="400" cy="400" rx={rx} ry={ry}
              transform={'rotate(' + (i * 3 - 22) + ' 400 400)'} stroke="#A2C4A2"
              strokeWidth={i % 4 === 0 ? 2 : 1} opacity={i % 4 === 0 ? .7 : .24}
              pathLength="1" className="opening-trace" style={delay(i * 25)} />
          })}
          <g className="opening-sun">
            <circle cx="400" cy="400" r="150" fill="#F8D86F" />
            <circle cx="400" cy="400" r="169" stroke="#F8D86F" strokeWidth="2" strokeDasharray="2 10" />
          </g>
          <g className="opening-spark" transform="translate(574 239)">
            <path d="M0 -37L8 -8L37 0L8 8L0 37L-8 8L-37 0L-8 -8Z" fill="#F6F0DD" />
          </g>
          <g className="opening-spark opening-spark--small" transform="translate(222 544)">
            <path d="M0 -23L5 -5L23 0L5 5L0 23L-5 5L-23 0L-5 -5Z" fill="#F8D86F" />
          </g>
        </svg>
        <div className="opening-type">
          <span className="opening-type-mask"><span>10</span></span>
          <span className="opening-type-mask opening-type-mask--month"><span>DIC</span></span>
          <span className="opening-year">2026</span>
        </div>
      </div>
    </button>
  )
}
