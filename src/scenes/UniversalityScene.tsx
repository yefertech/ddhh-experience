import type { CSSProperties, RefObject } from 'react'
import './UniversalityScene.css'

const delay = (ms: number): CSSProperties => ({ '--universal-delay': ms + 'ms' } as CSSProperties)
const word = (ms: number): CSSProperties => ({ '--delay': ms + 'ms' } as CSSProperties)

export function UniversalityCopy({ heading }: { heading: RefObject<HTMLHeadingElement | null> }) {
  return (
    <div className="scene-copy universality-copy">
      <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline universality-headline" aria-label="Libres. Iguales. Dignos.">
        <span className="word-mask"><span style={word(450)}>Libres.</span></span>
        <span className="word-mask accent"><span style={word(1250)}>Iguales.</span></span>
        <span className="word-mask"><span style={word(2250)}>Dignos.</span></span>
      </h1>
      <figure className="universality-quote">
        <blockquote className="scene-description universal-copy-line" style={delay(2900)}>Todos los seres humanos nacen libres e iguales en dignidad y derechos.</blockquote>
        <figcaption className="universal-attribution universal-copy-line" style={delay(3450)}>Artículo 1 · Declaración Universal de los Derechos Humanos</figcaption>
      </figure>
      <p className="scene-description universal-message universal-copy-line" style={delay(3900)}>Nuestras diferencias no cambian lo que nos corresponde por ser humanos.</p>
    </div>
  )
}

type Portrait = {
  id: string; x: number; y: number; skin: string; hair: string; shirt: string; disc: string;
  style: 'curls' | 'long' | 'silver' | 'short' | 'headwrap';
}
const people: Portrait[] = [
  { id: 'a', x: 280, y: 91, skin: '#a45c43', hair: '#38243c', shirt: '#e9ba66', disc: '#f1d89a', style: 'curls' },
  { id: 'b', x: 451, y: 207, skin: '#e6ae8a', hair: '#51344b', shirt: '#377769', disc: '#b5d9c3', style: 'long' },
  { id: 'c', x: 387, y: 390, skin: '#d3a17b', hair: '#ebe5e1', shirt: '#775b9d', disc: '#edb3a6', style: 'silver' },
  { id: 'd', x: 173, y: 390, skin: '#764638', hair: '#2b2437', shirt: '#d77b62', disc: '#f0cfad', style: 'short' },
  { id: 'e', x: 109, y: 207, skin: '#efc19a', hair: '#63457d', shirt: '#355f75', disc: '#e1d4f4', style: 'headwrap' },
]
const face = 'M-25 -13C-25 -32 -13 -42 0 -42C17 -42 26 -29 26 -13V1C26 20 13 31 0 31S-25 20 -25 1Z'
const body = 'M-59 74V64C-59 43 -34 33 -13 30L0 42L13 30C34 33 59 43 59 64V74Z'

function Hair({ person }: { person: Portrait }) {
  if (person.style === 'curls') return <g fill={person.hair}>
    <path d="M-31 -10V-29Q-28 -52 0 -54Q28 -54 31 -29V-8L23 -22Q2 -15 -14 -30L-25 -9Z"/>
    {[-23,-12,0,12,23].map((x,i)=><circle key={x} cx={x} cy={-43-Math.abs(2-i)*-2} r="12"/>)}
    <circle cx="-29" cy="-26" r="11"/><circle cx="29" cy="-26" r="11"/>
  </g>
  if (person.style === 'headwrap') return <g>
    <path d="M-30 3V-18C-30 -41 -16 -52 0 -52S30 -41 30 -18V3L23 -13Q-3 -19 -12 -34Q-21 -20 -24 3Z" fill={person.hair}/>
    <path d="M-25 -29Q-2 -55 26 -25M-18 -39Q-3 -27 23 -20" stroke="#b9a1ce" strokeWidth="2" strokeLinecap="round" fill="none"/>
  </g>
  if (person.style === 'silver') return <g>
    <path d="M-30 -3V-24C-30 -46 -13 -53 3 -51Q30 -48 30 -21V-4L23 -24Q8 -22 -5 -35Q-15 -22 -24 -19Z" fill={person.hair}/>
    <path d="M-21 -32Q-12 -44 1 -44M-5 -39Q9 -31 23 -32" stroke="#b0a5b5" strokeWidth="2" fill="none" strokeLinecap="round"/>
  </g>
  if (person.style === 'long') return <path d="M-29 -7V-24Q-28 -50 1 -51Q29 -50 30 -24V4L23 -12Q7 -21 -6 -33Q-13 -14 -24 -7Z" fill={person.hair}/>
  return <path d="M-28 -7V-27Q-26 -48 1 -49Q27 -48 28 -29V-7L21 -22Q1 -20 -10 -31L-23 -15Z" fill={person.hair}/>
}

function Person({ person, index }: { person: Portrait; index: number }) {
  const t = 430 + index * 250
  const clip = 'universal-person-' + person.id
  return (
    <g transform={'translate(' + person.x + ' ' + person.y + ')'} data-universal-person={person.id}>
      <defs><clipPath id={clip}><circle r="66"/></clipPath></defs>
      <circle className="universal-medallion" r="66" fill={person.disc} style={delay(t)}/>
      <circle className="universal-trace universal-person-ring" r="70" pathLength="1" stroke="#523d6e" strokeWidth="1.7" style={delay(t+80)}/>
      <g clipPath={'url(#'+clip+')'}>
        <g className="universal-person-color" style={delay(t+420)}>
          {person.style === 'long' && <path d="M-30 -19Q-34 12 -39 43H36Q30 13 30 -19Z" fill={person.hair}/>}
          <path d={body} fill={person.shirt}/>
          <path d="M-12 18V32L0 43L12 32V18Z" fill={person.skin}/>
          <ellipse cx="-25" cy="-3" rx="6" ry="9" fill={person.skin}/>
          <ellipse cx="26" cy="-3" rx="6" ry="9" fill={person.skin}/>
          <path d={face} fill={person.skin}/>
          <Hair person={person}/>
          <path d="M-36 62Q0 51 36 62" fill="none" stroke="#fff6e0" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round"/>
        </g>
        <g className="universal-outline" style={delay(t+120)} stroke="#523d6e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path className="universal-trace" pathLength="1" style={delay(t+100)} d={face}/>
          <path className="universal-trace" pathLength="1" style={delay(t+260)} d="M-59 74V64C-59 43 -34 33 -13 30M13 30C34 33 59 43 59 64V74"/>
        </g>
        <g className="universal-features" style={delay(t+780)} fill="#33263e">
          <circle cx="-10" cy="-5" r="2.8"/><circle cx="11" cy="-5" r="2.8"/>
          <path d="M-7 13Q0 20 8 13" stroke="#33263e" strokeWidth="2" strokeLinecap="round" fill="none"/>
          <path d="M0 -2L-2 5H2" stroke="#33263e" strokeWidth="1.4" opacity=".65" fill="none" strokeLinecap="round"/>
          {person.style==='silver' && <g fill="none" stroke="#503d52" strokeWidth="2"><circle cx="-10" cy="-5" r="9"/><circle cx="11" cy="-5" r="9"/><path d="M-1 -5H2M-25 -7H-19M20 -7H26"/></g>}
          {person.style==='long' && <g fill="#f9dfa5"><circle cx="-27" cy="9" r="3"/><circle cx="28" cy="9" r="3"/></g>}
          {person.style==='short' && <path d="M-15 -13Q-10 -16 -5 -13M6 -13Q11 -16 16 -13" fill="none" stroke="#33263e" strokeWidth="2" strokeLinecap="round"/>}
        </g>
      </g>
    </g>
  )
}

const connections = [
  'M343 114Q408 130 430 143',
  'M475 273Q476 329 435 343',
  'M317 408Q280 428 243 408',
  'M125 273Q100 319 125 343',
  'M130 143Q152 130 217 114',
]
const spokes = [
  'M280 161V190', 'M383 220L343 236', 'M346 335L322 302',
  'M214 335L238 302', 'M177 220L217 236',
]

export function UniversalityArtwork() {
  return (
    <svg className="universality-artwork" viewBox="0 0 560 500" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="universal-disc" x1="50" y1="30" x2="500" y2="450" gradientUnits="userSpaceOnUse">
          <stop stopColor="#604779"/><stop offset="1" stopColor="#46325f"/>
        </linearGradient>
        <clipPath id="universal-disc-clip"><circle cx="280" cy="254" r="201"/></clipPath>
      </defs>
      <g className="universal-background">
        <circle cx="280" cy="254" r="201" fill="url(#universal-disc)"/>
        <g clipPath="url(#universal-disc-clip)">
          <path className="universal-wave" style={delay(160)} d="M60 295Q145 198 270 296T500 255V480H60Z" fill="#8066a1"/>
          <path className="universal-wave" style={delay(330)} d="M65 371Q178 287 292 376T500 320V480H65Z" fill="#a48aba"/>
          {Array.from({length:6},(_,i)=><path key={i} d={'M70 '+(360+i*13)+'Q170 '+(274+i*13)+' 292 '+(354+i*13)+'T500 '+(331+i*13)} stroke="#e6d7ef" strokeWidth="1" opacity=".35"/>)}
        </g>
      </g>
      {[210,222,234].map((r,i)=><circle key={r} cx="280" cy="254" r={r} pathLength="1" className="universal-trace" style={delay(80+i*110)} stroke="#614b7e" opacity={.46-i*.09} strokeWidth="1.3"/>)}
      {connections.map((d,i)=><path key={d} className="universal-trace universal-connection" data-universal-connection={i+1} pathLength="1" d={d} style={delay(2090+i*150)} stroke="#f4dfa6" strokeWidth="5" strokeLinecap="round"/>)}
      {spokes.map((d,i)=><path key={d} className="universal-trace universal-spoke" pathLength="1" d={d} style={delay(2680+i*110)} stroke="#f9efda" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 5"/>)}
      {people.map((person,i)=><Person key={person.id} person={person} index={i}/>)}
      <g className="universal-center" style={delay(2800)}>
        <circle cx="280" cy="254" r="66" fill="#f8ebcb"/>
        <circle cx="280" cy="254" r="73" stroke="#f8ebcb" strokeWidth="1.5" strokeDasharray="2 7"/>
        <g className="universal-equals" style={delay(3100)} stroke="#513970" strokeWidth="12" strokeLinecap="round">
          <path className="universal-trace" pathLength="1" d="M252 241H308" style={delay(3100)}/>
          <path className="universal-trace" pathLength="1" d="M252 267H308" style={delay(3280)}/>
        </g>
      </g>
      {[[63,84],[496,88],[510,352],[51,346]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}><path className="universal-spark" style={delay(3540+i*140)} d="M0 -17L4 -4L17 0L4 4L0 17L-4 4L-17 0L-4 -4Z" fill={i%2?'#684b85':'#f9e6a8'} stroke="#684b85" strokeWidth="1"/></g>)}
      <g className="universal-pulse" style={delay(4100)}><circle cx="280" cy="254" r="79" stroke="#f7ebce" opacity=".65" strokeWidth="1.5"/></g>
    </svg>
  )
}
