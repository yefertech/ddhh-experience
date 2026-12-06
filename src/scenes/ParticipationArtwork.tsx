import type { CSSProperties } from 'react'

export const motifs: Record<string,string> = {
  play:'M0 -14A14 14 0 1 0 .01 -14Z M0 -6L6 -1L4 6H-4L-6 -1Z M0 -6V-14M6 -1L13 -5M4 6L8 12M-4 6L-8 12M-6 -1L-13 -5',
  home:'M-14 -2L0 -14L14 -2M-11 -4V13H11V-4M-4 13V3H4V13',
  years:'M-12 9Q-19 -6 -8 -12Q0 -17 8 -12Q19 -6 12 9M-8 13L0 8L8 13M-7 -2Q0 -9 7 -2Q0 8 -7 -2Z',
  vote:'M-14 3H14V13H-14ZM-9 3V-3H9V3M-6 -7L-1 -2L10 -14',
  culture:'M-13 -2C-14 -15 8 -17 13 -6C20 6 8 15 1 12C-4 10 3 5 -2 4C-9 5 -13 3 -13 -2ZM-8 -6h.1M-2 -10h.1M6 -9h.1M10 -2h.1',
  voice:'M-14 -11H14V7H1L-7 14V7H-14ZM-8 -3H8M-5 2H5',
  peace:'M-14 12Q-4 -4 14 -12M-7 3Q-17 -6 -12 -12Q-4 -8 -7 3M0 -3Q0 -15 6 -15Q12 -7 0 -3M5 -6Q14 -7 15 0Q10 4 5 -6',
  belief:'M0 -7A7 7 0 1 0 .01 -7Z M0 -15V-11M0 11V15M-15 0H-11M11 0H15M-11 -11L-8 -8M11 11L8 8M11 -11L8 -8M-11 11L-8 8',
  life:'M0 14C-30 -3 -10 -22 0 -10C10 -22 30 -3 0 14ZM-12 0H-5L-2 -5L2 6L5 -2L8 0H12',
  shield:'M0 -15L13 -10V0Q13 10 0 15Q-13 10 -13 0V-10ZM-6 0L-1 5L8 -6',
  learn:'M0 13Q-7 7 -14 10V-11Q-7 -13 0 -7Q7 -13 14 -11V10Q7 7 0 13ZM0 -7V13M-10 -5L-4 -3M4 -3L10 -5',
  heart:'M0 13C-30 -4 -10 -22 0 -10C10 -22 30 -4 0 13Z',
  hands:'M-15 6L-9 12L0 8L9 12L15 6M-15 0L-6 -8L0 -4L6 -8L15 0M-8 4L-2 -2Q0 -4 3 -1L7 3M-4 8L0 4',
  people:'M-7 -5a4 4 0 1 0 0 -8a4 4 0 0 0 0 8M7 -5a4 4 0 1 0 0 -8a4 4 0 0 0 0 8M-15 12V5Q-15 -3 -7 -3Q1 -3 1 5V12M1 12V5Q1 -3 7 -3Q15 -3 15 5V12',
  star:'M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z',
  leaf:'M-13 12Q-10 -15 14 -14Q15 8 -8 8M-13 12L8 -7',
  check:'M-11 0L-3 8L12 -10',
  book:'M0 13Q-7 7 -14 10V-11Q-7 -13 0 -7Q7 -13 14 -11V10Q7 7 0 13ZM0 -7V13',
  art:'M-13 -2C-14 -15 8 -17 13 -6C20 6 8 15 1 12C-4 10 3 5 -2 4C-9 5 -13 3 -13 -2ZM-8 -6h.1M-2 -10h.1M6 -9h.1M10 -2h.1',
}
export function PledgeSymbol({name,className=''}:{name:string;className?:string}) {
  return <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
    <g transform="translate(20 20)"><path className="pledge-symbol-line" pathLength="1" d={motifs[name] ?? motifs.star} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></g>
  </svg>
}
export function GestureHint({tap=false}:{tap?:boolean}) {
  return <svg viewBox="0 0 60 36" className={'pledge-gesture '+(tap?'pledge-tap':'pledge-swipe')} aria-hidden="true" fill="none">
    {!tap && <path d="M7 7H53M7 7L13 2M7 7L13 12M53 7L47 2M53 7L47 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>}
    <g className="pledge-finger">
      <circle className="pledge-touch-ring" cx="29" cy="10" r="8" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M24 18V8Q24 3 29 3Q33 3 33 8V18L36 15Q40 12 43 17L45 22Q46 28 39 34H26L17 23Q14 19 18 17Q21 16 24 20Z" fill="#fff2d6" stroke="#774c3d" strokeWidth="1.5" strokeLinejoin="round"/>
    </g>
  </svg>
}
export function PledgeSeal({count,color}:{count:number;color:string}) {
  return <svg className="pledge-seal" viewBox="0 0 190 190" fill="none" aria-hidden="true">
    <circle className="pledge-seal-disc" cx="95" cy="95" r="68" fill={color} opacity=".17"/>
    {[73,82].map((r,i)=><circle key={r} cx="95" cy="95" r={r} pathLength="1" className="pledge-seal-trace" stroke={color} strokeWidth="1.6" strokeDasharray={i?'2 6':undefined} style={{'--pledge-delay':(100+i*100)+'ms'} as CSSProperties}/>)}
    <g className="pledge-seal-heart">
      <path d="M95 138C-2 80 65 34 95 75C125 34 192 80 95 138Z" fill={color} opacity={count?'.9':'.25'}/>
      <path className="pledge-seal-trace" pathLength="1" d="M95 138C-2 80 65 34 95 75C125 34 192 80 95 138Z" stroke={color} strokeWidth="2.5" strokeLinejoin="round"/>
      {count>0&&<path className="pledge-seal-trace" pathLength="1" d="M77 98L91 112L115 85" stroke="#fff3d8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>}
    </g>
    {[0,1,2].map(i=><g key={i} transform={'rotate('+(i*120-20)+' 95 95) translate(95 16)'}><path className="pledge-seal-spark" d="M0 -9L3 -3L9 0L3 3L0 9L-3 3L-9 0L-3 -3Z" fill={color} opacity={i<count?1:.24}/></g>)}
  </svg>
}
export function RandomSymbol({version}:{version:number}) {
  return <svg viewBox="0 0 36 36" className="pledge-random-symbol" aria-hidden="true" fill="none">
    <g key={version} className={version?'pledge-dice-roll':''} transform="translate(18 18)">
      <rect x="-12" y="-12" width="24" height="24" rx="5" fill="none" stroke="currentColor" strokeWidth="2.2"/>
      {[[-6,-6],[6,-6],[0,0],[-6,6],[6,6]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="1.9" fill="currentColor"/>)}
    </g>
  </svg>
}
