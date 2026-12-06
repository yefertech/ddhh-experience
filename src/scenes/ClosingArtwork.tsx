import type { CSSProperties, Ref } from 'react'
import { rights, type Right } from '../content/rights'
import type { Suggestion } from '../content/commitments'
import { motifs, PledgeSymbol } from './ParticipationArtwork'

export const HASHTAG = '#DDHHGacheta'
export const CARD_WIDTH = 1080
export const CARD_HEIGHT = 1350

export const DISPLAY_FONT = "'Space Grotesk Variable', sans-serif"
export const BODY_FONT = "'Manrope Variable', sans-serif"
const measure = (text:string,size:number,weight:number,family:string) => {
  const ctx=document.createElement('canvas').getContext('2d')
  if(!ctx)return text.length*size*.6
  ctx.font=weight+' '+size+'px '+family
  return ctx.measureText(text).width
}
function wrap(text:string,size:number,width:number,weight:number,family:string) {
  const result:string[]=[]
  let line=''
  for(const word of text.split(/\s+/)){
    if(measure(word,size,weight,family)>width){
      if(line){result.push(line);line=''}
      for(const char of Array.from(word)){
        if(line&&measure(line+char,size,weight,family)>width){result.push(line);line=char}
        else line+=char
      }
    }else if(line&&measure(line+' '+word,size,weight,family)>width){result.push(line);line=word}
    else line+=(line?' ':'')+word
  }
  if(line)result.push(line)
  return result
}
function fit(text:string,max:number,min:number,width:number,maxLines:number,weight:number,family:string){
  for(let size=max;size>=min;size-=2){
    const lines=wrap(text,size,width,weight,family)
    if(lines.length<=maxLines)return {size,lines}
  }
  return {size:min,lines:wrap(text,min,width,weight,family)}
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

type TextProps={lines:string[];x:number;y:number;size:number;weight:number;family:string;ink:string;anchor?:'start'|'middle'|'end';step?:number}
function CardText({lines,x,y,size,weight,family,ink,anchor='start',step=size*1.12}:TextProps){
  // Coordenadas absolutas: el exportador dibuja estas mismas líneas con Canvas
  // y las fuentes ya cargadas, sin depender de fuentes externas dentro de SVG.
  return <>{lines.map((line,i)=><text key={i} data-card-text="true" x={x} y={y+i*step} fontSize={size} fontWeight={weight} fontFamily={family} fill={ink} textAnchor={anchor}>{line}{i<lines.length-1?' ':''}</text>)}</>
}
function RightsPattern({ink}:{ink:string}){
  const positions=[[92,174],[982,169],[103,372],[972,386],[75,570],[1002,581],[105,760],[983,792],[98,990],[978,1000],[540,1140]]
  return <g className="card-rights-pattern" aria-hidden="true" fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
    {rights.map((right,i)=><g key={right.id} data-background-right={right.id} transform={'translate('+positions[i][0]+' '+positions[i][1]+') rotate('+(-22+i%4*14)+') scale('+(2.2+i%3*.28)+')'}>
      <g className="card-pattern-icon" style={{'--card-delay':(160+i*65)+'ms'} as CSSProperties} opacity=".095">
        <circle r="21" strokeWidth=".6" strokeDasharray="1 3"/>
        <path d={motifs[right.motif]??motifs.star} strokeWidth="1.35" pathLength="1"/>
      </g>
    </g>)}
  </g>
}
type Props={svgRef:Ref<SVGSVGElement>;right?:Right;name:string;actions:readonly Suggestion[];image:string;logos:readonly [string,string]}
export function ShareCard({svgRef,right,name,actions,image,logos}:Props){
  const ink=right?.foreground??'#164638', bg=right?.background??'#e7d8a6', light=right?.light??'#f8edce', accent=right?.accent??'#57917b'
  const personalized=Boolean(name.trim())
  const title=right?.title??'Diferentes historias. Los mismos derechos.'
  const nameFit=fit(name,102,48,930,2,700,DISPLAY_FONT)
  const titleFit=fit(title,personalized?58:78,44,930,2,700,DISPLAY_FONT)
  const nameTop=128
  const nameEnd=personalized?nameTop+nameFit.lines.length*nameFit.size*1.04:128
  const kicker=actions.length?'Mi compromiso con':'Un mensaje que nos une'
  const kickerY=nameEnd+(personalized?34:24)
  const titleY=kickerY+titleFit.size+12
  const titleEnd=titleY+(titleFit.lines.length-1)*titleFit.size*1.07+14
  const actionSize=actions.length===1?50:actions.length===2?45:40
  const rows=actions.length?actions.map(item=>({id:item.id,symbol:item.symbol,lines:wrap(item.text,actionSize,778,650,BODY_FONT)})):[{id:'general',symbol:'heart',lines:wrap('La dignidad, el respeto y la igualdad nos unen.',47,778,650,BODY_FONT)}]
  const fontSize=actions.length?actionSize:47
  const rowHeights=rows.map(row=>Math.max(88,row.lines.length*fontSize*1.16+25))
  const rowGap=13
  const rowsHeight=rowHeights.reduce((sum,h)=>sum+h,0)+rowGap*(rows.length-1)
  const artTop=titleEnd+12
  const artHeight=Math.min(personalized?440:510,Math.max(160,1160-artTop-rowsHeight-24))
  const rowStart=artTop+artHeight+Math.max(15,(1160-artTop-artHeight-rowsHeight)/2)
  const cy=artTop+artHeight*.5
  const rad=artHeight*.48
  return <svg ref={svgRef} className="share-card" data-card-layout={personalized?'named':'anonymous'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label={'Tarjeta '+(personalized?'de '+name:'conmemorativa')+': '+title+'. '+actions.map(a=>a.text).join(' ')} fill={ink}>
    <rect width="1080" height="1350" fill={bg}/>
    <g className="card-landscape">
      <path d="M0 0H1080V470Q888 398 660 492T0 448Z" fill={light}/>
      <path d="M-40 435Q180 300 405 433T1120 357" stroke={accent} strokeWidth="3" fill="none" opacity=".3"/>
      {Array.from({length:6},(_,i)=><path key={i} d={'M-40 '+(440+i*20)+'Q180 '+(305+i*20)+' 405 '+(438+i*20)+'T1120 '+(362+i*20)} stroke={ink} strokeWidth="2" fill="none" opacity=".1"/>)}
      <path d="M0 1040Q230 1160 450 1090T1080 1050V1350H0Z" fill={light} opacity=".28"/>
    </g>
    <RightsPattern ink={ink}/>
    <g className="card-heading">
      <CardText lines={['10 DE DICIEMBRE · 2026']} x={540} y={55} size={29} weight={750} family={BODY_FONT} ink={ink} anchor="middle"/>
      <CardText lines={['Día Internacional de los Derechos Humanos']} x={540} y={94} size={29} weight={600} family={BODY_FONT} ink={ink} anchor="middle"/>
    </g>
    {personalized&&<g className="card-name" data-card-name="true">
      <CardText lines={nameFit.lines} x={540} y={nameTop+nameFit.size*.87} size={nameFit.size} step={nameFit.size*1.04} weight={700} family={DISPLAY_FONT} ink={ink} anchor="middle"/>
    </g>}
    <g className="card-title">
      <CardText lines={[kicker]} x={540} y={kickerY} size={31} weight={650} family={BODY_FONT} ink={ink} anchor="middle"/>
      <CardText lines={titleFit.lines} x={540} y={titleY} size={titleFit.size} step={titleFit.size*1.07} weight={700} family={DISPLAY_FONT} ink={ink} anchor="middle"/>
    </g>
    <g className="card-person" style={{'--hero-y':cy+'px'} as CSSProperties}>
      <circle cx="540" cy={cy} r={rad} fill={light}/>
      <path d={'M '+(540-rad*.95)+' '+(cy+rad*.52)+' Q 540 '+(cy+rad*.9)+' '+(540+rad*.95)+' '+(cy-rad*.35)} fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" opacity=".32"/>
      {[1.04,1.14,1.22].map((ratio,i)=><ellipse key={ratio} cx="540" cy={cy} rx={rad*ratio} ry={rad*ratio*.84} transform={'rotate('+(-28+i*28)+' 540 '+cy+')'} fill="none" stroke={ink} strokeWidth="2" opacity=".28"/>)}
      <image data-card-image="true" href={image} x={540-artHeight*.69} y={artTop} width={artHeight*1.38} height={artHeight} preserveAspectRatio="xMidYMid meet"/>
      {[[540-rad*1.23,cy-rad*.48],[540+rad*1.19,cy-rad*.65],[540+rad*1.28,cy+rad*.63]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}><path className="card-art-spark" d="M0 -22L5 -5L22 0L5 5L0 22L-5 5L-22 0L-5 -5Z" fill={accent}/></g>)}
    </g>
    <g className="card-actions">
      {rows.map((row,i)=>{
        const top=rowStart+rowHeights.slice(0,i).reduce((sum,h)=>sum+h+rowGap,0)
        const middle=top+rowHeights[i]/2
        const baseline=middle-(row.lines.length-1)*fontSize*1.16/2+fontSize*.34
        return <g key={row.id} className="card-action-row" data-card-action={row.id} style={{'--card-delay':(1050+i*150)+'ms'} as CSSProperties}>
          <g transform={'translate(123 '+middle+') rotate('+(-8+i*8)+')'}>
            <g className="card-action-symbol" data-symbol={row.symbol}>
              <path d="M-43 -19Q-31 -48 1 -45Q35 -46 47 -14Q53 22 25 39Q-5 51 -35 30Q-54 12 -43 -19Z" fill={light}/>
              <path d="M-46 11Q-57 -23 -23 -45M25 42Q51 27 50 -3" fill="none" stroke={accent} strokeWidth="2.4" strokeLinecap="round"/>
              <path className="card-action-stroke" pathLength="1" d={motifs[row.symbol]??motifs.star} transform="scale(2.05)" stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <path d="M35 -43L38 -35L46 -32L38 -29L35 -21L32 -29L24 -32L32 -35Z" fill={accent}/>
            </g>
          </g>
          <CardText lines={row.lines} x={192} y={baseline} size={fontSize} step={fontSize*1.16} weight={650} family={BODY_FONT} ink={ink}/>
        </g>
      })}
    </g>
    <g className="card-signature">
      <CardText lines={[HASHTAG]} x={540} y={1202} size={38} weight={700} family={DISPLAY_FONT} ink={ink} anchor="middle"/>
      <path d="M0 1240Q260 1208 540 1230T1080 1230V1350H0Z" fill="#ffffff"/>
      <g className="card-brands" aria-label="Alcaldía de Gachetá y Escuela de Liderazgo y Cultura Ciudadana">
        <image data-card-logo="alcaldia" href={logos[0]} x="190" y="1240" width="290" height="100" preserveAspectRatio="xMidYMid meet"/>
        <image data-card-logo="escuela" href={logos[1]} x="600" y="1240" width="290" height="100" preserveAspectRatio="xMidYMid meet"/>
      </g>
    </g>
  </svg>
}
export function ClosingMotif({right}:{right?:Right}) { return <PledgeSymbol name={right?.motif??'heart'} className="closing-motif"/> }
