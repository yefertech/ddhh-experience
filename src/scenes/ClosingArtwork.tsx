import type { Ref } from 'react'
import type { Right } from '../content/rights'
import { PledgeSymbol } from './ParticipationArtwork'

export const HASHTAG = '#DDHHGacheta'
export const CARD_WIDTH = 1080
export const CARD_HEIGHT = 1350

// Se mide con la misma familia que usa el SVG, de modo que la vista previa
// y el PNG comparten geometría incluso con nombres largos.
function lines(text:string,size:number,width:number,weight=700) {
  const ctx=document.createElement('canvas').getContext('2d')
  if(!ctx) return [text]
  ctx.font=weight+' '+size+'px Arial, sans-serif'
  const result:string[]=[]
  let line=''
  for(const word of text.split(/\s+/)) {
    const chars=Array.from(word)
    if(ctx.measureText(word).width>width){
      if(line){result.push(line);line=''}
      let piece=''
      for(const char of chars){
        if(piece&&ctx.measureText(piece+char).width>width){result.push(piece);piece=char}
        else piece+=char
      }
      line=piece
    } else if(line&&ctx.measureText(line+' '+word).width>width){result.push(line);line=word}
    else line+=(line?' ':'')+word
  }
  if(line)result.push(line)
  return result
}
export function CardIcon() {
  return <svg viewBox="0 0 260 240" className="closing-envelope" aria-hidden="true" fill="none">
    <ellipse className="closing-orbit" cx="130" cy="118" rx="116" ry="93" transform="rotate(-24 130 118)" stroke="#e9cc85" strokeWidth="1.4" strokeDasharray="3 7"/>
    <g className="closing-envelope-card">
      <rect x="74" y="25" width="112" height="158" rx="10" fill="#f7e7c4"/>
      <circle cx="130" cy="74" r="29" fill="#dbb66a"/>
      <path d="M130 93C82 64 114 43 130 64C146 43 178 64 130 93Z" fill="#2f7259"/>
      <path d="M99 117H161M110 131H150" stroke="#2f7259" strokeWidth="5" strokeLinecap="round"/>
    </g>
    <g className="closing-envelope-body"><path d="M40 94L130 152L220 94V203H40Z" fill="#c6d9b6" stroke="#315f4e" strokeWidth="2"/><path d="M40 203L112 137Q130 121 148 137L220 203Z" fill="#e9d092" stroke="#315f4e" strokeWidth="2"/></g>
    {[[-1,51,52],[1,211,45],[1,233,154]].map(([sign,x,y],i)=><g key={i} transform={'translate('+x+' '+y+') rotate('+sign*15+')'}><path className="closing-spark" d="M0 -14L4 -4L14 0L4 4L0 14L-4 4L-14 0L-4 -4Z" fill="#f6d784"/></g>)}
  </svg>
}
type Props={svgRef:Ref<SVGSVGElement>;right?:Right;name:string;actions:string[];image:string}
export function ShareCard({svgRef,right,name,actions,image}:Props) {
  const ink=right?.foreground??'#164638', bg=right?.background??'#e7d8a6', light=right?.light??'#f8edce'
  const title=right?.title??'Diferentes historias. Los mismos derechos.'
  const titleLines=lines(title,62,910)
  const nameLines=lines(name||'Gachetá',45,900)
  const actionLines=actions.length?actions.flatMap((action,i)=>lines(action,38,855,600).map((line,j)=>({line,first:j===0,key:i+'-'+j}))):[{line:'La dignidad, el respeto y la igualdad',first:false,key:'a'},{line:'nos unen.',first:false,key:'b'}]
  return <svg ref={svgRef} className="share-card" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label={'Tarjeta de '+(name||'Gachetá')+': '+title+'. '+actions.join(' ')} fontFamily="Arial, sans-serif" fill={ink}>
    <rect width="1080" height="1350" fill={bg}/>
    <g className="card-landscape">
      <path d="M0 489Q190 311 393 474T1080 351V0H0Z" fill={light}/>
      <path d="M0 412Q230 240 469 386T1080 271" stroke={ink} strokeWidth="2" fill="none" opacity=".26"/>
      {Array.from({length:6},(_,i)=><path key={i} d={'M0 '+(430+i*17)+'Q230 '+(260+i*17)+' 469 '+(405+i*17)+'T1080 '+(290+i*17)} stroke={ink} strokeWidth="2" fill="none" opacity=".13"/>)}
      <circle cx="540" cy="340" r="242" fill={light}/>
      {[252,268,284].map((r,i)=><ellipse key={r} cx="540" cy="340" rx={r} ry={r*.86} transform={'rotate('+(-30+i*30)+' 540 340)'} fill="none" stroke={ink} strokeWidth="2" opacity=".36"/>)}
    </g>
    <g className="card-heading">
      <text x="540" y="68" textAnchor="middle" fontSize="29" fontWeight="700" letterSpacing="1.5">GACHETÁ · 10 DE DICIEMBRE DE 2026</text>
      <text x="540" y="107" textAnchor="middle" fontSize="27">Día Internacional de los Derechos Humanos</text>
    </g>
    <g className="card-person">
      {image&&<image data-card-image="true" href={image} x="265" y="132" width="550" height="480" preserveAspectRatio="xMidYMid meet"/>}
      {[[246,221],[835,184],[827,487]].map(([x,y],i)=><path key={i} d="M0 -22L5 -5L22 0L5 5L0 22L-5 5L-22 0L-5 -5Z" transform={'translate('+x+' '+y+')'} fill={ink} opacity=".8"/>)}
    </g>
    <g className="card-title">
      <text x="76" y="654" fontSize="30" fontWeight="700">{actions.length?'Mi compromiso con':'Un mensaje que nos une'}</text>
      <text x="74" y="727" fontSize="62" fontWeight="700" letterSpacing="-2">{titleLines.map((line,i)=><tspan key={i} x="74" dy={i?65:0}>{line}</tspan>)}</text>
    </g>
    <g className="card-actions" fontSize="38" fontWeight="600">
      {actionLines.map((entry,i)=><g key={entry.key} transform={'translate(0 '+(727+(titleLines.length-1)*65+64+i*46)+')'}>
        {entry.first&&<path d="M78 -13L91 0L111 -24" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>}
        <text x={actions.length?128:76} y="0">{entry.line}</text>
      </g>)}
    </g>
    <g className="card-signature">
      <path d="M76 1183H1004" stroke={ink} strokeWidth="2" opacity=".45"/>
      <text x="76" y={nameLines.length>1?1230:1250} fontSize="45" fontWeight="700">{nameLines.map((line,i)=><tspan key={i} x="76" dy={i?48:0}>{line}</tspan>)}</text>
      <text x="1004" y="1310" textAnchor="end" fontSize="30" fontWeight="700">{HASHTAG}</text>
      <path d="M76 1296H130" stroke={ink} strokeWidth="6" strokeLinecap="round"/>
    </g>
  </svg>
}
export function ClosingMotif({right}:{right?:Right}) { return <PledgeSymbol name={right?.motif??'heart'} className="closing-motif"/> }
