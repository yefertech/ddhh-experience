import type { CSSProperties, RefObject } from 'react'
import './EverydayScene.css'

const at = (ms: number): CSSProperties => ({ '--day-delay': ms + 'ms' } as CSSProperties)
const word = (ms: number): CSSProperties => ({ '--delay': ms + 'ms' } as CSSProperties)

const moments = [
  { id: 'home', label: 'En casa', detail: 'Una vida digna.', color: '#bd6b49', time: 1450 },
  { id: 'school', label: 'En la escuela', detail: 'Aprender y crecer.', color: '#376a91', time: 2050 },
  { id: 'work', label: 'En el trabajo', detail: 'Trato justo y digno.', color: '#8d6531', time: 2650 },
  { id: 'community', label: 'En comunidad', detail: 'Participar y convivir.', color: '#386b55', time: 3250 },
] as const

export function EverydayCopy({ heading }: { heading: RefObject<HTMLHeadingElement | null> }) {
  return (
    <div className="scene-copy everyday-copy">
      <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline everyday-headline" aria-label="Tus derechos están más cerca de lo que imaginas.">
        <span className="word-mask"><span style={word(350)}>Tus derechos</span></span>
        <span className="word-mask"><span style={word(600)}>están más</span></span>
        <span className="word-mask accent"><span style={word(900)}>cerca de lo</span></span>
        <span className="word-mask accent"><span style={word(1200)}>que imaginas.</span></span>
      </h1>
      <p className="scene-description everyday-lead" style={at(1250)}>Están presentes en lo que vivimos cada día.</p>
      <div className="everyday-moments" aria-label="Los derechos en nuestra vida cotidiana">
        {moments.map(moment => <div key={moment.id} className="everyday-moment" data-everyday-moment={moment.id} style={{ ...at(moment.time + 450), '--moment-color': moment.color } as CSSProperties}>
          <span className="everyday-moment-mark" aria-hidden="true"/>
          <div><strong>{moment.label}</strong><span>{moment.detail}</span></div>
        </div>)}
      </div>
      <p className="scene-description everyday-ending" style={at(4650)}>Los derechos humanos nos acompañan en cada lugar, en cada etapa de la vida.</p>
    </div>
  )
}

function Tree({ x, y, size = 1, time, color = '#397d65' }: { x: number; y: number; size?: number; time: number; color?: string }) {
  return <g transform={'translate('+x+' '+y+') scale('+size+')'}>
    <g className="day-grow" style={at(time)}>
      <ellipse cx="0" cy="2" rx="18" ry="5" fill="#254e43" opacity=".16"/>
      <path d="M0 0V-37" stroke="#795b42" strokeWidth="5" strokeLinecap="round"/>
      <path d="M0 -18L-10 -30M0 -24L12 -38" stroke="#795b42" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M0 -60C-12 -65 -22 -49 -17 -40C-33 -25 -12 -15 0 -21C13 -14 30 -30 17 -42C23 -53 12 -65 0 -60Z" fill={color}/>
      <path d="M-10 -44Q-15 -37 -8 -32" stroke="#e3edbc" strokeWidth="2" strokeLinecap="round" opacity=".65"/>
    </g>
  </g>
}

function Resident({ x, y, shirt, skin, time, dx = 0, dy = 0, small = false }: { x: number; y: number; shirt: string; skin: string; time: number; dx?: number; dy?: number; small?: boolean }) {
  return <g transform={'translate('+x+' '+y+') scale('+(small ? .78 : 1)+')'}>
    <g className="day-resident" style={{ ...at(time), '--walk-x': dx+'px', '--walk-y':dy+'px' } as CSSProperties}>
      <ellipse rx="12" ry="3" fill="#28564d" opacity=".24"/>
      <path d="M-5 -18L-6 -2M5 -18L6 -2" stroke="#344852" strokeWidth="5" strokeLinecap="round"/>
      <path d="M-5 -2H-10M6 -2H10" stroke="#344852" strokeWidth="3.5" strokeLinecap="round"/>
      <path d="M-10 -30L-15 -18M10 -30L15 -18" stroke={skin} strokeWidth="4.5" strokeLinecap="round"/>
      <rect x="-11" y="-35" width="22" height="21" rx="8" fill={shirt}/>
      <circle cy="-44" r="10" fill={skin}/>
      <path d="M-10 -45Q-12 -58 0 -57Q12 -57 10 -44L4 -49L-5 -48Z" fill="#3a343e"/>
      <path d="M-3 -41Q0 -38 3 -41" stroke="#614236" strokeWidth="1.2" strokeLinecap="round"/>
    </g>
  </g>
}

function Window({x,y}: {x:number;y:number}) {
  return <g transform={'translate('+x+' '+y+')'}><rect x="-10" y="-11" width="20" height="22" rx="2" fill="#f8e9b6" stroke="#46665f" strokeWidth="1.8"/><path d="M0 -10V10M-9 0H9" stroke="#46665f" strokeWidth="1.2"/></g>
}

function Home() {
  return <g transform="translate(142 224)" data-everyday-place="home">
    <ellipse className="day-ground-detail" style={at(1310)} cy="7" rx="76" ry="18" fill="#d9e8b6"/>
    <g className="day-build" style={at(1450)}>
      <path d="M-57 -4V-68H55V-4Z" fill="#f9e8cb" stroke="#4e6c60" strokeWidth="2"/>
      <path d="M55 -68L76 -78V-15L55 -4Z" fill="#d7ad85" stroke="#4e6c60" strokeWidth="2" strokeLinejoin="round"/>
    </g>
    <g className="day-roof" style={at(1680)}>
      <path d="M-67 -67L0 -117L65 -67L76 -78L11 -128L-8 -122Z" fill="#a75343" stroke="#72463e" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M-67 -67L0 -117L65 -67Z" fill="#e38b68" stroke="#72463e" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M-32 -93L-32 -114H-18V-103" fill="#ae6a50" stroke="#72463e" strokeWidth="1.8"/>
    </g>
    <g className="day-detail" style={at(1920)}>
      <Window x={-34} y={-46}/><Window x={34} y={-46}/>
      <rect x="-12" y="-44" width="24" height="40" rx="8 8" fill="#5e8574"/>
      <circle cx="6" cy="-22" r="2" fill="#f9d87d"/>
      <path d="M-17 -1H17M-21 4H21" stroke="#b68c67" strokeWidth="3" strokeLinecap="round"/>
      <path d="M0 -82C-18 -94 -6 -105 0 -97C6 -105 18 -94 0 -82Z" fill="#f6df9e"/>
    </g>
  </g>
}

function School() {
  return <g transform="translate(444 227)" data-everyday-place="school">
    <ellipse className="day-ground-detail" style={at(1900)} cy="6" rx="86" ry="18" fill="#c4e1d6"/>
    <g className="day-build" style={at(2050)}>
      <rect x="-70" y="-66" width="140" height="65" rx="3" fill="#e8eff0" stroke="#43697a" strokeWidth="2"/>
      <path d="M-22 -2V-92H22V-2Z" fill="#f9ebbf" stroke="#43697a" strokeWidth="2"/>
    </g>
    <g className="day-roof" style={at(2280)}>
      <path d="M-77 -66L-65 -82H65L77 -66Z" fill="#497fa1" stroke="#43697a" strokeWidth="2"/>
      <path d="M-29 -91L0 -117L29 -91Z" fill="#386a91" stroke="#43697a" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M0 -117V-138" stroke="#43697a" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M0 -138Q15 -143 24 -135V-123Q12 -130 0 -125Z" fill="#eabf68"/>
    </g>
    <g className="day-detail" style={at(2510)}>
      <Window x={-47} y={-41}/><Window x={47} y={-41}/>
      <rect x="-11" y="-41" width="22" height="40" rx="3" fill="#547c89"/>
      <circle cy="-74" r="10" fill="#fff5d5" stroke="#43697a" strokeWidth="1.5"/>
      <path d="M0 -81V-74L5 -71" stroke="#43697a" strokeWidth="1.7" strokeLinecap="round"/>
      <path d="M-14 -49Q-7 -53 0 -48Q7 -53 14 -49V-42Q7 -45 0 -40Q-7 -45 -14 -42Z" fill="#386a91"/>
    </g>
  </g>
}

function Work() {
  return <g transform="translate(149 385)" data-everyday-place="work">
    <ellipse className="day-ground-detail" style={at(2490)} cy="6" rx="85" ry="19" fill="#e5d9a5"/>
    <g className="day-build" style={at(2650)}>
      <path d="M-62 -4V-81H62V-4Z" fill="#f6e4bd" stroke="#72694f" strokeWidth="2"/>
      <path d="M62 -81L75 -91V-15L62 -4Z" fill="#d9b47b" stroke="#72694f" strokeWidth="2"/>
      <rect x="-65" y="-87" width="130" height="9" rx="3" fill="#9d7850"/>
    </g>
    <g className="day-roof" style={at(2860)}>
      <path d="M-65 -63H65L77 -42H-77Z" fill="#f8d57c" stroke="#72694f" strokeWidth="1.8"/>
      {[-65,-25,15,55].map((x,i)=><path key={x} d={'M'+x+' -63H'+(x+19)+'L'+(x+24)+' -42H'+(x-4)+'Z'} fill={i%2?'#bd7954':'#cd8b60'}/>)}
      <path d="M-77 -42H77V-35Q67 -27 57 -35Q47 -27 37 -35Q27 -27 17 -35Q7 -27 -3 -35Q-13 -27 -23 -35Q-33 -27 -43 -35Q-53 -27 -63 -35Q-77 -27 -77 -35Z" fill="#bc7650"/>
    </g>
    <g className="day-detail" style={at(3100)}>
      <rect x="-47" y="-29" width="52" height="25" rx="3" fill="#598b83" stroke="#72694f" strokeWidth="2"/>
      <path d="M-42 -24H0M-21 -28V-5" stroke="#d5e9d4" strokeWidth="2" opacity=".8"/>
      <rect x="20" y="-32" width="28" height="28" rx="3" fill="#815f47"/>
      <circle cx="40" cy="-17" r="2" fill="#f7d67f"/>
      <path d="M-13 -76V-70H13V-76M-6 -76V-81H6V-76" stroke="#fff2ce" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="-70" y="-4" width="140" height="5" rx="2" fill="#9f8862"/>
    </g>
  </g>
}

function Community() {
  return <g transform="translate(443 385)" data-everyday-place="community">
    <ellipse className="day-ground-detail" style={at(3050)} cy="9" rx="92" ry="30" fill="#b4d4ab" stroke="#83ab83" strokeWidth="1.5"/>
    <g className="day-build" style={at(3250)}>
      <path d="M-62 -5V-60M62 -5V-60M-32 -5V-60M32 -5V-60" stroke="#536a60" strokeWidth="6" strokeLinecap="round"/>
      <path d="M-69 -1H69V8H-69Z" fill="#e9d3a5" stroke="#667867" strokeWidth="1.5"/>
    </g>
    <g className="day-roof" style={at(3480)}>
      <path d="M-76 -59L0 -109L76 -59Z" fill="#458577" stroke="#325d55" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M-76 -59H76V-51H-76Z" fill="#326859"/>
      <path d="M0 -104L-31 -62M0 -104L31 -62" stroke="#c9e0bd" strokeWidth="2" opacity=".6"/>
    </g>
    <g className="day-detail" style={at(3700)}>
      <path d="M-55 -15H55M-45 -15V-5M45 -15V-5" stroke="#ad805a" strokeWidth="5" strokeLinecap="round"/>
      <path d="M-28 -32Q0 -13 28 -32" stroke="#efcb75" strokeWidth="2"/>
      {[-21,0,21].map((x,i)=><path key={x} d={'M'+(x-7)+' -28L'+(x+7)+' -28L'+x+' -16Z'} fill={['#e78e78','#f7dc87','#9fcbb7'][i]}/>)}
    </g>
  </g>
}

const paths = [
  'M142 238C145 270 216 280 293 284',
  'M444 241C440 272 370 280 293 284',
  'M149 401C155 352 220 324 293 284',
  'M443 401C430 350 366 318 293 284',
]
const trees = [[74,267,.75,1130],[225,220,.8,1200],[356,224,.84,1300],[528,270,.77,1400],[74,403,.85,1450],[241,429,.75,1650],[350,430,.78,1770],[526,409,.83,1850]] as const

export function EverydayArtwork() {
  return <svg className="everyday-artwork" viewBox="0 0 600 510" fill="none" aria-hidden="true">
    <defs>
      <clipPath id="day-land-clip"><path d="M30 175Q48 68 164 40Q294 9 435 48Q567 82 575 220L570 383Q550 470 420 488Q300 505 160 482Q35 456 27 345Z"/></clipPath>
      <linearGradient id="day-sky" x1="300" y1="20" x2="300" y2="480" gradientUnits="userSpaceOnUse"><stop stopColor="#b0d6e7"/><stop offset="1" stopColor="#e6efdc"/></linearGradient>
      <linearGradient id="day-grass" x1="300" y1="160" x2="300" y2="490" gradientUnits="userSpaceOnUse"><stop stopColor="#d7e5ba"/><stop offset="1" stopColor="#8fbd9c"/></linearGradient>
    </defs>
    <g className="day-landscape">
      <path d="M30 175Q48 68 164 40Q294 9 435 48Q567 82 575 220L570 383Q550 470 420 488Q300 505 160 482Q35 456 27 345Z" fill="url(#day-sky)" stroke="#eaf4ec" strokeWidth="3"/>
      <g clipPath="url(#day-land-clip)">
        <g className="day-sun" style={at(180)}><circle cx="412" cy="86" r="40" fill="#f6d887"/><circle cx="412" cy="86" r="47" stroke="#f7e8b9" strokeDasharray="2 7" strokeWidth="2"/></g>
        <g className="day-cloud day-cloud-one" style={at(500)} fill="#f6faf5" opacity=".85"><path d="M99 79Q100 61 118 66Q130 43 151 62Q170 59 174 79Z"/></g>
        <g className="day-cloud day-cloud-two" style={at(800)} fill="#f6faf5" opacity=".8"><path d="M464 107Q468 91 482 96Q496 75 512 95Q529 93 534 107Z"/></g>
        <path className="day-mountain" style={at(260)} d="M-10 236L137 74Q153 55 170 74L273 181L350 99Q362 87 375 102L610 243V310H-10Z" fill="#80a9a6"/>
        <path className="day-mountain" style={at(480)} d="M-10 254L90 154L154 201L250 106Q263 94 277 108L420 245L515 136Q529 122 544 137L610 201V320H-10Z" fill="#548b80"/>
        <path className="day-mountain" style={at(650)} d="M-10 255Q114 166 252 235T610 209V510H-10Z" fill="#7fb39c"/>
        <path className="day-ground" style={at(800)} d="M-10 258Q132 226 294 252T610 246V510H-10Z" fill="url(#day-grass)"/>
        <g stroke="#eff3d7" strokeWidth="1.6" opacity=".7">
          {[0,1,2,3].map(i=><path key={i} className="day-trace" pathLength="1" style={at(1000+i*75)} d={'M25 '+(445+i*12)+'Q160 '+(412+i*12)+' 300 '+(455+i*12)+'T575 '+(438+i*12)}/>)}
        </g>
        {paths.map((d,i)=><g key={d} data-everyday-path={i+1}>
          <path className="day-trace day-road" pathLength="1" style={at(1050+i*180)} d={d} stroke="#769d83" strokeWidth="24" strokeLinecap="round"/>
          <path className="day-trace day-road" pathLength="1" style={at(1120+i*180)} d={d} stroke="#f8eccd" strokeWidth="18" strokeLinecap="round"/>
          <path className="day-trace" pathLength="1" style={at(1450+i*180)} d={d} stroke="#c4ab78" strokeWidth="1.6" strokeLinecap="round"/>
        </g>)}
        {trees.map(([x,y,size,time],i)=><Tree key={i} x={x} y={y} size={size} time={time} color={i%3===0?'#5f9476':i%3===1?'#397d65':'#8eae67'}/>)}
        <Home/><School/><Work/><Community/>
        <g className="day-plaza" style={at(3550)}>
          <circle cx="293" cy="284" r="35" fill="#f5e9c8" stroke="#719b83" strokeWidth="3"/>
          <circle cx="293" cy="284" r="27" stroke="#c5ad79" strokeWidth="1.7" strokeDasharray="2 5"/>
          <path d="M293 303C240 271 279 253 293 272C307 253 346 271 293 303Z" fill="#397b69"/>
        </g>
        <Resident x={188} y={265} skin="#c58d69" shirt="#c96f55" time={2300} dx={-24} dy={-15}/>
        <Resident x={214} y={275} skin="#efbd96" shirt="#765f9b" time={2500} dx={-30} dy={-12} small/>
        <Resident x={396} y={264} skin="#87503d" shirt="#467ea5" time={2850} dx={28} dy={-16}/>
        <Resident x={370} y={275} skin="#e0a67b" shirt="#dca749" time={3000} dx={30} dy={-12} small/>
        <Resident x={214} y={383} skin="#ac6e50" shirt="#356b61" time={3450} dx={-24} dy={18}/>
        <Resident x={384} y={383} skin="#eac19e" shirt="#946f9e" time={3900} dx={24} dy={18}/>
        <Resident x={409} y={402} skin="#b67e5f" shirt="#e0ac61" time={4050} dx={-20} dy={-12} small/>
        <g className="day-heart-ring" style={at(4700)}><circle cx="293" cy="284" r="38" stroke="#f8f3da" strokeWidth="2"/></g>
      </g>
    </g>
    <path className="day-trace" pathLength="1" style={at(100)} d="M20 173Q40 54 161 30Q298 -1 442 39Q582 76 586 220L581 385Q561 482 420 499Q300 515 156 493Q23 467 17 345Z" stroke="#5b8d8b" strokeWidth="1.5" opacity=".48"/>
    <g transform="translate(49 118)"><path className="day-spark" style={at(4300)} d="M0 -17L4 -4L17 0L4 4L0 17L-4 4L-17 0L-4 -4Z" fill="#fff5d0" stroke="#53827e" strokeWidth="1.2"/></g>
    <g transform="translate(551 124)"><path className="day-spark" style={at(4480)} d="M0 -13L3 -3L13 0L3 3L0 13L-3 3L-13 0L-3 -3Z" fill="#f6d887"/></g>
  </svg>
}
