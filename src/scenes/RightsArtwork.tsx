import type { CSSProperties } from 'react'
import type { Right } from '../content/rights'

const at = (ms: number): CSSProperties => ({ '--right-delay': ms+'ms' } as CSSProperties)

// Símbolos originales, separados de los personajes de Adobe. Se dibujan
// con rutas ligeras y se animan de forma distinta según el tema.
const symbols: Record<string, string[]> = {
  play:['M0 -28A28 28 0 1 0 .01 -28Z M0 -12L12 -3L7 12H-7L-12 -3Z M0 -12V-28M12 -3L26 -9M7 12L16 23M-7 12L-16 23M-12 -3L-26 -9','M-28 12Q-8 -28 25 -10M-22 23Q0 -1 30 1'],
  home:['M-28 -5L0 -29L28 -5M-22 -10V25H22V-10M-7 25V6H7V25','M0 4C-22 -8 -9 -21 0 -12C9 -21 22 -8 0 4Z'],
  years:['M-23 19C-36 -5 -23 -28 0 -28S36 -5 23 19M-12 27L0 17L12 27','M-17 -4Q0 -21 17 -4Q0 22 -17 -4Z'],
  vote:['M-29 6H29V27H-29ZM-18 6V-5H18V6M-11 11H11','M-12 -13L-2 -3L20 -28'],
  culture:['M-27 -4C-28 -28 14 -35 26 -13C40 11 15 29 1 25C-8 22 5 12 -3 9C-18 10 -27 5 -27 -4Z','M-16 -11h.01M-3 -20h.01M12 -17h.01M19 -4h.01 M-15 27L24 -28'],
  voice:['M-29 -24H29V14H0L-15 29V14H-29Z','M-17 -5H17M-11 4H11'],
  peace:['M-28 20Q-8 -8 25 -22M-14 5Q-33 -13 -24 -23Q-8 -16 -14 5M0 -6Q-1 -29 12 -30Q22 -13 0 -6M9 -12Q28 -14 30 -1Q19 8 9 -12','M-27 26Q0 30 28 12'],
  belief:['M0 -14A14 14 0 1 0 .01 -14Z M0 -31V-23M0 23V31M-31 0H-23M23 0H31M-22 -22L-16 -16M22 22L16 16M22 -22L16 -16M-22 22L-16 16','M-25 26Q0 39 25 26'],
  life:['M0 27C-58 -6 -19 -42 0 -19C19 -42 58 -6 0 27Z','M-24 0H-11L-5 -11L4 13L11 -4L17 0H24'],
  shield:['M0 -31L27 -21V-1Q27 21 0 31Q-27 21 -27 -1V-21Z','M-13 0L-3 11L15 -12'],
  learn:['M0 26Q-14 14 -29 19V-23Q-14 -27 0 -15Q14 -27 29 -23V19Q14 14 0 26ZM0 -15V26','M-20 -10L-8 -7M-20 -2L-8 1M8 -7L20 -10M8 1L20 -2'],
}
export function RightsArtwork({ right }: { right: Right }) {
  const paths = symbols[right.motif]
  return (
    <svg className="rights-vector" viewBox="0 0 480 420" fill="none" aria-hidden="true">
      <defs><clipPath id={'right-disc-'+right.id}><path d="M240 31C345 18 435 108 428 214C423 319 346 384 240 386C128 388 47 320 50 213C52 111 133 43 240 31Z"/></clipPath></defs>
      <g className="rights-disc" style={at(30)}>
        <path d="M240 31C345 18 435 108 428 214C423 319 346 384 240 386C128 388 47 320 50 213C52 111 133 43 240 31Z" fill={right.light}/>
        <g clipPath={'url(#right-disc-'+right.id+')'}>
          <path className="rights-wave" style={at(150)} d="M-10 247Q110 110 239 237T490 190V440H-10Z" fill={right.accent} opacity=".25"/>
          <path className="rights-wave" style={at(300)} d="M-10 321Q110 210 252 316T490 255V440H-10Z" fill={right.accent} opacity=".34"/>
          {Array.from({length:7},(_,i)=><path key={i} className="rights-trace" pathLength="1" style={at(260+i*65)} d={'M-10 '+(315+i*11)+'Q110 '+(204+i*11)+' 252 '+(310+i*11)+'T490 '+(249+i*11)} stroke={right.foreground} opacity=".22" strokeWidth="1.2"/>)}
        </g>
      </g>
      {Array.from({length:4},(_,i)=><ellipse key={i} className="rights-trace" pathLength="1" cx="240" cy="209" rx={183+i*10} ry={158+i*10} transform={'rotate('+(-28+i*14)+' 240 209)'} stroke={right.foreground} strokeWidth="1.1" opacity={.33-i*.045} style={at(80+i*120)}/>)}
      <g transform="translate(82 102) rotate(-12)">
        <g className="rights-symbol" style={at(620)}>
          <circle r="39" fill={right.background} stroke={right.foreground} strokeWidth="1.4"/>
          {paths.map((d,i)=><path key={d} className="rights-trace rights-symbol-path" pathLength="1" d={d} stroke={right.foreground} strokeWidth={right.motif==='culture'&&i===1?4:2.6} strokeLinecap="round" strokeLinejoin="round" style={at(760+i*180)} />)}
        </g>
      </g>
      <g transform="translate(403 305) rotate(14)">
        <g className="rights-symbol rights-symbol-secondary" style={at(980)}>
          <circle r="29" fill={right.foreground}/>
          <path className="rights-trace" pathLength="1" d={paths[1]} transform="scale(.67)" stroke={right.light} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" style={at(1090)}/>
        </g>
      </g>
      <g transform="translate(397 78)"><path className="rights-star" style={at(1150)} d="M0 -23L5 -5L23 0L5 5L0 23L-5 5L-23 0L-5 -5Z" fill={right.accent}/></g>
      <g transform="translate(73 329)"><path className="rights-star" style={at(1320)} d="M0 -15L3 -3L15 0L3 3L0 15L-3 3L-15 0L-3 -3Z" fill={right.foreground}/></g>
      {Array.from({length:5},(_,i)=><circle key={i} className="rights-particle" style={at(1400+i*90)} cx={342+i*15} cy={49+(i%2)*12} r={2+i%2} fill={right.accent}/>)}
    </svg>
  )
}
