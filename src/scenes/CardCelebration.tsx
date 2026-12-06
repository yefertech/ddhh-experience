import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { rights } from '../content/rights'
import { motifs } from './ParticipationArtwork'
import './CardCelebration.css'

export const CELEBRATION_MS=2100
const dove='M-15 7Q-8 5-4 0Q-16-3-14-14Q-5-12 0-4Q2-15 9-15Q10-6 5-2L13-4L17-1L12 1Q9 10 0 11L-10 15L-7 8Z'
const symbols=[...rights.map(right=>({name:right.motif,path:motifs[right.motif]??motifs.star})),{name:'dove',path:dove},{name:'heart',path:motifs.heart},{name:'star',path:motifs.star}]

type Props={message:string;thumbnail?:string;styleName:string;onSkip:()=>void}
export function CardCelebration({message,thumbnail,styleName,onSkip}:Props){
  const skip=useRef<HTMLButtonElement>(null)
  useEffect(()=>{skip.current?.focus({preventScroll:true})},[])
  return <div className="card-celebration" role="group" aria-label="Celebración de tu tarjeta" onKeyDown={event=>{
    if(event.key==='Escape'){event.preventDefault();event.stopPropagation();onSkip()}
  }}>
    <div className="card-celebration-content">
      <div className="card-celebration-art" aria-hidden="true">
        <svg viewBox="0 0 420 320" fill="none">
          <circle className="celebration-halo" cx="210" cy="158" r="116" fill="#e6c975" fillOpacity=".09"/>
          <g className="celebration-orbits" stroke="currentColor" strokeWidth="1">
            <ellipse cx="210" cy="158" rx="179" ry="98" transform="rotate(-24 210 158)" opacity=".24"/>
            <ellipse cx="210" cy="158" rx="173" ry="99" transform="rotate(24 210 158)" strokeDasharray="3 7" opacity=".36"/>
            <circle cx="210" cy="158" r="125" strokeDasharray="2 8" opacity=".22"/>
          </g>
          {symbols.map((symbol,i)=>{
            const angle=(i/symbols.length)*Math.PI*2-Math.PI/2
            const rx=i%2?173:151,ry=i%2?111:127
            const x=Math.cos(angle)*rx,y=Math.sin(angle)*ry
            return <g key={i} transform="translate(210 158)">
              <g className="celebration-particle" data-motif={symbol.name} style={{'--symbol-x':x.toFixed(2)+'px','--symbol-y':y.toFixed(2)+'px','--symbol-delay':(i%5)*35+'ms'} as CSSProperties}>
                <circle r="21" stroke="currentColor" opacity=".30"/>
                <path d={symbol.path} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </g>
            </g>
          })}
          <g className="celebration-seal" transform="translate(210 158)">
            <rect className="celebration-card-outline" x="-54" y="-67.5" width="108" height="135" rx="5" fill="#214f40" stroke="#f1d28a" strokeWidth="1.6"/>
            <path className="celebration-seal-heart" d={motifs.heart} transform="scale(1.7)" fill="#f1d28a" fillOpacity=".2" stroke="#f1d28a" strokeWidth="1.4" strokeLinejoin="round"/>
            <path d="M-30 40H30M-19 48H19" stroke="#f1d28a" opacity=".55" strokeLinecap="round"/>
          </g>
          <g className="celebration-sparks" stroke="#f1d28a" strokeWidth="1.5" strokeLinejoin="round">
            <path d={motifs.star} transform="translate(137 78) scale(.8)"/>
            <path d={motifs.star} transform="translate(286 217) scale(.7)"/>
            <path d={motifs.star} transform="translate(289 98) scale(.36)"/>
          </g>
        </svg>
        {thumbnail&&<img className="celebration-real-card" data-celebration-preview={styleName} src={thumbnail} alt="" width={240} height={300}/>}
      </div>
      <div className="card-celebration-message" role="status">
        <h2>{message.slice(0,message.lastIndexOf(' '))} <span>cuenta.</span></h2>
        <p>Los derechos humanos también se construyen con pequeñas acciones.</p>
      </div>
      <button type="button" ref={skip} className="celebration-skip" onClick={onSkip}>Ver mi tarjeta <span aria-hidden="true">→</span></button>
    </div>
  </div>
}
