import type { ReactNode } from 'react'
// Señal breve, sin área clicable propia. Acompaña a controles reales.
export function InteractionHint({children,kind='tap'}:{children:ReactNode;kind?:'tap'|'swipe'|'observe'}){
 return <span className={'ciu-hint ciu-hint--'+kind} data-hint={kind}>
 {kind==='observe'?<svg viewBox="0 0 32 28" aria-hidden="true" fill="none"><path d="M2 14Q16-1 30 14Q16 29 2 14Z" stroke="currentColor" strokeWidth="1.6"/><circle cx="16" cy="14" r="4" stroke="currentColor" strokeWidth="1.6"/></svg>:<svg viewBox="0 0 42 32" aria-hidden="true" fill="none">
 {kind==='swipe'&&<path d="M3 6H39M3 6l5-4M3 6l5 4M39 6l-5-4M39 6l-5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>}
 <g className="ciu-hint-hand"><circle className="ciu-hint-ring" cx="20" cy="9" r="8" stroke="currentColor" strokeWidth="1.3"/><path d="M16 18V8Q16 4 20 4Q24 4 24 8V17L27 14Q31 12 34 17L35 22Q36 26 30 31H18L10 22Q8 18 12 17Q14 17 16 20Z" fill="#fff1d4" stroke="#77533e" strokeWidth="1.5" strokeLinejoin="round"/></g>
 </svg>}
 <span>{children}</span></span>
}
