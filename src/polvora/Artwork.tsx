import type {CSSProperties} from 'react'

const base=import.meta.env.BASE_URL
export const imagePath=(id:string)=>base+'assets/polvora/'+id+'.webp'
export const logos=[base+'assets/identidad/alcaldia.webp',base+'assets/identidad/escuela.webp']
const star='M0 -18L4 -4L18 0L4 4L0 18L-4 4L-18 0L-4 -4Z'
export function Mascot({id,className=''}:{id:string;className?:string}){
 return <img className={'pol-mascot '+className} src={imagePath(id)} alt="" width="800" height="800" decoding="async" onError={e=>{if(!e.currentTarget.dataset.fallback){e.currentTarget.dataset.fallback='1';e.currentTarget.src=base+'assets/polvora/respaldo.svg'}}}/>
}
function StringLights(){
 return <g className="pol-lights">
  <path className="pol-draw" pathLength="1" d="M-10 38Q200 164 410 38" stroke="#bd9566" strokeWidth="3" fill="none"/>
  {Array.from({length:7},(_,i)=>{const x=20+i*60,y=38+63*(1-((x-200)/210)**2);return <g key={i} className="pol-pop" style={{'--delay':(.25+i*.12)+'s'} as CSSProperties}><path d={'M'+x+' '+y+'v15'} stroke="#bd9566" strokeWidth="3"/><circle cx={x} cy={y+23} r="24" fill="#ffd37a" opacity=".09"/><circle cx={x} cy={y+23} r="13" fill="#ffd37a" opacity=".23"/><circle cx={x} cy={y+23} r="7" fill="#fff0a0"/></g>})}
 </g>
}
function House(){return <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><path className="pol-draw" pathLength="1" d="M44 204L200 76L356 204M75 179V343H325V179M167 343V251H233V343"/><path className="pol-draw" pathLength="1" d="M111 223H149V261H111ZM251 223H289V261H251Z"/><path d="M100 161V111H133V134" opacity=".7"/></g>}
function RiskSymbol(){return <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path className="pol-draw" pathLength="1" d="M200 40L355 321H45Z"/><path className="pol-draw" pathLength="1" d="M200 124V226"/><circle className="pol-pop" cx="200" cy="266" r="10" fill="currentColor"/>{[0,1,2].map(i=><path key={i} className="pol-draw" pathLength="1" d={'M'+(83+i*117)+' 353h'+(72-i*5)} opacity=".45"/>)}</g>}
function QuietWaves(){return <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">{[0,1,2].map(i=><path key={i} className="pol-draw" pathLength="1" style={{'--delay':i*.18+'s'} as CSSProperties} d={'M30 '+(90+i*25)+' Q75 '+(30+i*35)+' 120 '+(90+i*25)+' T210 '+(90+i*25)+' T300 '+(90+i*25)+' T390 '+(90+i*25)} opacity={.6-i*.12}/>)}<path className="pol-draw" pathLength="1" d="M55 340H345" strokeDasharray="1" opacity=".35"/></g>}
function Emergency(){return <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
 <path className="pol-draw" pathLength="1" d="M100 75H300Q315 75 315 90V310Q315 325 300 325H100Q85 325 85 310V90Q85 75 100 75Z"/>
 <path className="pol-draw" pathLength="1" d="M160 75V48H240V75M125 145H275M125 200H275M125 255H275" opacity=".55"/>
 {[0,1,2].map(i=><g key={i} className="pol-pop" style={{'--delay':(.35+i*.25)+'s'} as CSSProperties}><circle cx="110" cy={145+i*55} r="15" fill="var(--pol-bg)"/><path d={'M103 '+(145+i*55)+'l5 5 10 -12'} strokeWidth="3"/></g>)}
 </g>}
export function Artwork({scene,image}:{scene:string;image:string}){
 const wide=scene==='celebrate'||scene==='community'
 return <div className={'pol-art pol-art--'+scene+(wide?' pol-art--wide':'')}>
 <svg viewBox="0 0 400 400" aria-hidden="true" className="pol-stage-svg">
  <defs><radialGradient id={'glow-'+scene}><stop stopColor="var(--pol-accent)" stopOpacity=".28"/><stop offset="1" stopColor="var(--pol-accent)" stopOpacity="0"/></radialGradient></defs>
  <circle cx="200" cy="200" r="195" fill={'url(#glow-'+scene+')'}/>
  {scene==='welcome'||scene==='celebrate'?<><StringLights/><path className="pol-draw" pathLength="1" d="M28 351Q110 297 200 344T372 350" fill="none" stroke="var(--pol-accent)" strokeWidth="2" opacity=".5"/></>:scene==='children'||scene==='pets'?<House/>:scene==='risk'?<RiskSymbol/>:scene==='community'?<QuietWaves/>:scene==='emergency'?<Emergency/>:<g stroke="currentColor" fill="none" opacity=".4"><path className="pol-draw" pathLength="1" d="M43 85H357V315H43Z"/><path className="pol-draw" pathLength="1" d="M22 107L60 66M340 334L378 293"/></g>}
  {[0,1,2,3].map(i=><g key={i} className="pol-pop" style={{'--delay':(.5+i*.12)+'s'} as CSSProperties}><path d={star} transform={'translate('+[44,350,315,85][i]+' '+[152,121,340,295][i]+') scale('+[.6,.85,.45,.35][i]+')'} fill="var(--pol-accent)" opacity=".75"/></g>)}
 </svg>
 <Mascot id={image}/>
 {scene==='risk'&&<div className="pol-risk-labels"><span>Manos</span><span>Ojos</span><span>Audición</span></div>}
 </div>
}
export function InstitutionalLogos(){return <div className="pol-logos"><img src={logos[0]} alt="Alcaldía Municipal de Gachetá"/><img src={logos[1]} alt="Escuela de Cultura Ciudadana"/></div>}
