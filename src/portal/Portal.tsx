import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { AmbientField } from '../artwork/AmbientField'
import { campaigns, type Campaign } from './catalog'
import './Portal.css'

const asset=(path:string)=>import.meta.env.BASE_URL+path
const star='M0 -22L5 -5L22 0L5 5L0 22L-5 5L-22 0L-5 -5Z'

function PortalMark(){
  return <img src={asset('portal.svg')} width="48" height="48" alt="" aria-hidden="true"/>
}
function ContactSheet(){
  return <svg className="portal-contact-sheet" viewBox="0 0 310 138" fill="none" aria-hidden="true">
    <g stroke="#d6e4d0" opacity=".3"><path d="M5 104Q110 20 305 71"/><path d="M7 115Q115 32 303 83" strokeDasharray="2 6"/></g>
    {[-1,0,1].map((n,i)=><g key={n} transform={'translate('+(62+i*91)+' 66) rotate('+[-12,5,12][i]+')'}>
      <g className="portal-mini-print" style={{'--mini-delay':(i*120)+'ms'} as CSSProperties}>
        <rect x="-34" y="-43" width="68" height="88" rx="2" fill="#f6f0dd"/>
        <rect x="-28" y="-37" width="56" height="57" fill={['#c9dfea','#f7d66b','#d3e5ca'][i]}/>
        {i===0?<path d="M-23 13l17-24 13 15 11-10 9 19z" fill="#416b83"/>:i===1?<path d={star} transform="translate(0 -9) scale(.75)" fill="#153e33"/>:<g stroke="#38664a" strokeWidth="2.5"><circle cy="-9" r="16"/><ellipse cy="-9" rx="25" ry="9" transform="rotate(-24 0 -9)"/></g>}
        <path d="M-16 28h32M-9 34h18" stroke="#476d5c" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M-14-48h28v13h-28z" fill="#91b5c3" opacity=".86"/>
      </g>
    </g>)}
  </svg>
}
function CoverArt({campaign}:{campaign:Campaign}){
  const id='cover-'+campaign.id
  if(campaign.id==='seguridad-vial')return <div className="portal-cover portal-cover--road"><svg viewBox="0 0 480 380" aria-hidden="true"><circle cx="340" cy="100" r="82" fill="#f5c542"/><path d="M0 220L130 85L240 215L360 120L480 230V380H0Z" fill="#416b77"/><path d="M-20 370Q240 160 500 320" stroke="#d5e0e5" strokeWidth="88" fill="none"/><path d="M-20 370Q240 160 500 320" stroke="#46525b" strokeWidth="76" fill="none"/><path d="M-20 370Q240 160 500 320" stroke="#f5c542" strokeWidth="3" strokeDasharray="12 10" fill="none"/></svg><img src={asset(campaign.cover)} alt={campaign.coverAlt} width="800" height="800" decoding="async"/></div>
  if(campaign.id==='salud-mental')return <div className="portal-cover portal-cover--mental"><svg viewBox="0 0 480 380" aria-hidden="true"><circle cx="240" cy="174" r="137" fill="#B9A6D9"/><path d="M0 282Q120 213 240 285T480 265V380H0Z" fill="#A8C8DC"/><path d="M0 330Q120 268 240 330T480 315V380H0Z" fill="#8DAFC7"/><g fill="none" stroke="#645080" strokeWidth="2" opacity=".65"><path d="M45 120Q10 200 45 275M65 145Q40 200 65 255M435 120Q470 200 435 275M415 145Q440 200 415 255"/><path d="M350 30H415Q430 30 430 45V75Q430 88 415 88H386L370 102V88H350Q337 88 337 75V45Q337 30 350 30Z"/></g></svg><img src={asset(campaign.cover)} alt={campaign.coverAlt} width="800" height="1000" decoding="async"/></div>
  if(campaign.id==='bienestar-animal')return <div className="portal-cover portal-cover--animal"><svg viewBox="0 0 480 380" aria-hidden="true"><circle cx="240" cy="155" r="125" fill="#D8A18A"/><path d="M0 285Q120 215 240 285T480 270V380H0Z" fill="#879C7D"/><path d="M0 340Q120 275 240 330T480 320V380H0Z" fill="#617C5C"/><g fill="#984B35" opacity=".6" transform="translate(390 69)"><path d="M0 0Q-20 13-9 20Q0 14 9 20Q20 13 0 0Z"/>{[-12,-4,4,12].map((x,i)=><ellipse key={x} cx={x} cy={i===0||i===3?-3:-10} rx="3.5" ry="5"/>)}</g></svg><img src={asset(campaign.cover)} alt={campaign.coverAlt} width="949" height="1000" decoding="async"/></div>
  if(campaign.id==='gacheta-empieza-por-ti')return <div className="portal-cover portal-cover--town">
    <svg viewBox="0 0 480 380" aria-hidden="true"><circle cx="365" cy="100" r="65" fill="#e9b861"/><path d="M0 210L110 66L215 202L335 85L480 212V380H0Z" fill="#9baa76"/><path d="M0 280Q110 164 240 264T480 238V380H0Z" fill="#71844e"/><path d="M0 337Q130 242 260 327T480 297V380H0Z" fill="#4c663e"/><path d="M10 375Q140 285 245 330T480 280" fill="none" stroke="#e5c895" strokeWidth="16"/><path d="M337 224V176H395V224Z" fill="#f5e9ce"/><path d="M329 176L366 145L403 176Z" fill="#b85d39"/></svg>
    <img src={asset(campaign.cover)} alt={campaign.coverAlt} width="720" height="900" decoding="async"/>
  </div>
  if(campaign.id==='prevencion-polvora')return <div className="portal-cover portal-cover--lights">
    <svg viewBox="0 0 480 380" aria-hidden="true" fill="none">
      <path d="M0 36Q240 160 480 36" stroke="#c9ae78" strokeWidth="2"/>
      {[0,1,2,3,4,5,6].map(i=>{const x=20+i*73,y=36+62*Math.sin(Math.PI*x/480);return <g key={i}><path d={'M'+x+' '+y+'v14'} stroke="#c9ae78" strokeWidth="2"/><circle cx={x} cy={y+22} r="15" fill="#ffd37a" opacity=".13"/><circle cx={x} cy={y+22} r="7" fill="#ffd37a"/></g>})}
      <path d="M0 340Q110 272 245 333T480 325V380H0Z" fill="#234b4c"/>
      <path d="M0 357Q130 307 260 356T480 348V380H0Z" fill="#38685c"/>
      {[0,1,2,3,4].map(i=><path key={i} d={star} fill="#f7d66b" opacity=".8" transform={'translate('+[40,105,403,437,365][i]+' '+[190,268,151,263,311][i]+') scale('+[.36,.22,.46,.22,.26][i]+')'}/>)}
    </svg>
    <img src={asset(campaign.cover)} alt={campaign.coverAlt} width="800" height="800" decoding="async" onError={e=>{if(!e.currentTarget.dataset.fallback){e.currentTarget.dataset.fallback='1';e.currentTarget.src=asset('assets/polvora/respaldo.svg')}}}/>
  </div>
  return <div className="portal-cover">
    <svg viewBox="0 0 480 380" fill="none" aria-hidden="true">
      <defs>
        <clipPath id={id+'-disc'}><circle cx="240" cy="188" r="130"/></clipPath>
        <pattern id={id+'-dots'} width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#153e33" opacity=".23"/></pattern>
      </defs>
      <g className="portal-orbits" stroke="currentColor">
        {[0,1,2,3,4].map(i=><ellipse key={i} cx="240" cy="188" rx={176+i*8} ry={115+i*7} transform={'rotate('+(-28+i*14)+' 240 188)'} opacity={i%2?.18:.46} strokeDasharray={i%2?'2 7':undefined}/>)}
      </g>
      <circle cx="240" cy="188" r="130" fill="var(--campaign-accent)"/>
      <g clipPath={'url(#'+id+'-disc)'}>
        <rect x="110" y="58" width="260" height="260" fill={'url(#'+id+'-dots)'}/>
        <path d="M95 233Q160 155 240 230T390 220V330H95Z" fill="#ec9e70"/>
        <path d="M95 260Q170 204 240 261T390 250V330H95Z" fill="#e9b64f"/>
        <path d="M95 288Q170 232 240 289T390 279V330H95Z" fill="#1f5b46"/>
        {[0,1,2,3].map(i=><path key={i} d={'M95 '+(285+i*9)+'Q170 '+(229+i*9)+' 240 '+(286+i*9)+'T390 '+(276+i*9)} stroke="#f6f0dd" opacity=".5"/>)}
      </g>
      <circle cx="240" cy="188" r="141" stroke="var(--campaign-accent)" strokeDasharray="2 7" opacity=".65"/>
      <path className="portal-spark" d={star} transform="translate(376 83)" fill="var(--campaign-ink)"/>
      <path d={star} transform="translate(103 288) scale(.55)" fill="var(--campaign-accent)"/>
      <circle cx="372" cy="282" r="4" fill="var(--campaign-accent)"/>
    </svg>
    <img src={asset(campaign.cover)} alt={campaign.coverAlt} width="800" height="800" loading="eager" decoding="async" onError={event=>{if(campaign.id==='prevencion-polvora'&&!event.currentTarget.dataset.fallback){event.currentTarget.dataset.fallback='true';event.currentTarget.src=asset('assets/polvora/respaldo.svg')}}}/>
  </div>
}
function CampaignCard({campaign,index}:{campaign:Campaign;index:number}){
  const {palette}=campaign
  const style={'--campaign-surface':palette.surface,'--campaign-ink':palette.ink,'--campaign-accent':palette.accent,'--campaign-muted':palette.muted,'--photo-angle':[-2,1.5,-1,2][index%4]+'deg','--photo-delay':(Math.min(index,8)*130)+'ms','--gust-period':([19,23,29,17,31][index%5]+Math.floor(index/5)*1.7)+'s'} as CSSProperties
  return <article className="portal-campaign" style={style} data-campaign={campaign.id}>
    <a className="portal-campaign-link" href={campaign.href} aria-label={'Abrir '+campaign.title}>
      <span className="portal-tape" aria-hidden="true"/>
      <div className="portal-photo-window">
        <div className="portal-developed"><CoverArt campaign={campaign}/></div>
        <span className="portal-exposure" aria-hidden="true"/>
      </div>
      <div className="portal-campaign-copy">
        <div className="portal-campaign-meta"><span>{campaign.category}</span><time dateTime={campaign.date}>{campaign.dateLabel}</time></div>
        <h3>{campaign.title}</h3>
        <p className="portal-campaign-headline">{campaign.headline[0]} <strong>{campaign.headline[1]}</strong></p>
        <p className="portal-description">{campaign.description}</p>
        <div className="portal-campaign-bottom"><span>{campaign.format}</span><span className="portal-open">Vivir experiencia <ArrowUpRight size={19} aria-hidden="true"/></span></div>
      </div>
    </a>
  </article>
}
export function Portal(){
  const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [paused,setPaused]=useState(false)
  const [visible,setVisible]=useState(()=>!document.hidden)
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)')
    const update=()=>setReduced(media.matches)
    const visibility=()=>setVisible(!document.hidden)
    media.addEventListener('change',update)
    document.addEventListener('visibilitychange',visibility)
    update();visibility()
    return ()=>{media.removeEventListener('change',update);document.removeEventListener('visibilitychange',visibility)}
  },[])
  const [revealed,setRevealed]=useState(false)
  const motion=!paused&&!reduced&&visible
  useEffect(()=>{
    if(!motion){setRevealed(true);return}
    if(revealed)return
    const timeout=window.setTimeout(()=>setRevealed(true),1750+Math.min(Math.max(campaigns.length-1,0),8)*130)
    return ()=>window.clearTimeout(timeout)
  },[motion,revealed])
  return <main className="portal" data-motion={motion?'on':'off'} data-reveal={revealed?'done':'developing'}>
    <AmbientField/>
    <div className="portal-shell">
      <header className="portal-header">
        <div className="portal-brand"><PortalMark/><span className="portal-wordmark">Narr<strong>UX</strong><small>Historias que se viven.</small></span></div>
        <button className="portal-motion" type="button" disabled={reduced} aria-pressed={paused||reduced} aria-label={reduced?'Movimiento reducido por preferencia del dispositivo':paused?'Activar animaciones':'Pausar animaciones'} onClick={()=>setPaused(value=>!value)}>{paused||reduced?<Play size={18}/>:<Pause size={18}/>}</button>
      </header>
      <section className="portal-intro" aria-labelledby="portal-title">
        <h1 id="portal-title">Historias que<br/><span>se viven.</span></h1>
        <div className="portal-intro-side"><ContactSheet/><p>Campañas, ideas y presentaciones para explorar a tu ritmo. Cada historia, una forma distinta de conectar.</p></div>
      </section>
      <section className="portal-library" aria-label="Tablero de experiencias">
        <div className="portal-board">
          <div className="portal-board-surface">
            <div className="portal-grid">{campaigns.map((campaign,index)=><CampaignCard key={campaign.id} campaign={campaign} index={index}/>)}</div>
          </div>
        </div>
      </section>
    </div>
  </main>
}
