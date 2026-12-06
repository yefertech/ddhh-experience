import type { CSSProperties, Ref } from 'react'
import { rights, type Right } from '../content/rights'
import type { Suggestion } from '../content/commitments'
import { motifs, PledgeSymbol } from './ParticipationArtwork'

export const HASHTAG = '#DDHHGacheta'
export const CARD_WIDTH = 1080
export const CARD_HEIGHT = 1350

export const DISPLAY_FONT = "'Space Grotesk Variable', sans-serif"
export const BODY_FONT = "'Manrope Variable', sans-serif"
let measurementContext:CanvasRenderingContext2D|null=null
const measure = (text:string,size:number,weight:number,family:string) => {
  const ctx=measurementContext??(measurementContext=document.createElement('canvas').getContext('2d'))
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
// Los derechos son frases conocidas. Nunca se parten palabras para encajar.
// Se reduce la fuente antes de componer las líneas y se reserva un margen
// para pequeñas diferencias de medición entre SVG y Canvas.
function fitRightTitle(text:string,max:number,width:number,maxLines:number,weight:number,family:string,maxHeight=Infinity){
  const words=text.trim().split(/\s+/)
  const usable=width*.96
  for(let size=max;size>=12;size--){
    if(words.some(word=>measure(word,size,weight,family)>usable))continue
    const lines:string[]=[]
    let line=''
    for(const word of words){
      if(line&&measure(line+' '+word,size,weight,family)>usable){lines.push(line);line=word}
      else line+=(line?' ':'')+word
    }
    if(line)lines.push(line)
    if(lines.length<=maxLines&&size*(1.17+(lines.length-1)*1.08)<=maxHeight)return {size,lines}
  }
  return {size:12,lines:[text]}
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
  const initialNameFit=fit(name,102,48,930,2,700,DISPLAY_FONT)
  const nameFit=initialNameFit.lines.length>1?fit(name,80,44,930,2,700,DISPLAY_FONT):initialNameFit
  const titleFit=fitRightTitle(title,personalized?58:78,930,2,700,DISPLAY_FONT)
  const nameTop=128
  const nameEnd=personalized?nameTop+nameFit.lines.length*nameFit.size*1.04:128
  const kicker=actions.length?'Mi compromiso con':'Un mensaje que nos une'
  const kickerY=nameEnd+(personalized?72:24)
  const titleY=kickerY+titleFit.size+12
  const titleEnd=titleY+(titleFit.lines.length-1)*titleFit.size*1.07+14
  const actionSize=actions.length===1?50:actions.length===2?45:40
  const rows=actions.length?actions.map(item=>({id:item.id,symbol:item.symbol,lines:wrap(item.text,actionSize,778,650,BODY_FONT)})):[{id:'general',symbol:'heart',lines:wrap('La dignidad, el respeto y la igualdad nos unen.',47,778,650,BODY_FONT)}]
  const fontSize=actions.length?actionSize:47
  const rowHeights=rows.map(row=>Math.max(88,row.lines.length*fontSize*1.16+25))
  const rowGap=13
  const rowsHeight=rowHeights.reduce((sum,h)=>sum+h,0)+rowGap*(rows.length-1)
  const artTop=titleEnd+32
  const artHeight=Math.min(personalized?440:510,Math.max(130,1160-artTop-rowsHeight-48))
  const rowStart=artTop+artHeight+Math.max(42,(1160-artTop-artHeight-rowsHeight)/2)
  const cy=artTop+artHeight*.5
  const rad=artHeight*.40
  return <svg ref={svgRef} className="share-card" data-card-style="editorial" data-card-layout={personalized?'named':'anonymous'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label={'Tarjeta '+(personalized?'de '+name:'conmemorativa')+': '+title+'. '+actions.map(a=>a.text).join(' ')} fill={ink}>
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
      <g data-right-title="true" data-title-width="930"><CardText lines={titleFit.lines} x={540} y={titleY} size={titleFit.size} step={titleFit.size*1.07} weight={700} family={DISPLAY_FONT} ink={ink} anchor="middle"/></g>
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

/** Segunda composición: un cartel cívico de alto contraste, con una
 *  retícula asimétrica y el personaje en un sol recortado por cintas. */
export type CardStyle='editorial'|'poster'|'collage'|'manifesto'|'constellation'|'roots'|'postcard'|'mosaic'|'ribbon'|'cover'
export const CARD_STYLES = ['editorial','poster','collage','manifesto','constellation','roots','postcard','mosaic','ribbon','cover'] as const
export const CARD_STYLE_LABELS: Record<CardStyle,string> = { editorial:'Editorial',poster:'Póster',collage:'Collage',manifesto:'Manifiesto',constellation:'Constelación',roots:'Raíces',postcard:'Correspondencia',mosaic:'Mosaico',ribbon:'Trama',cover:'Portada' }
export function PosterCard({svgRef,right,name,actions,image,logos}:Props){
  const ink=right?.foreground??'#164638', bg=right?.background??'#e7d8a6', light=right?.light??'#f8edce', accent=right?.accent??'#57917b'
  const personalized=Boolean(name.trim())
  const title=right?.title??'Diferentes historias. Los mismos derechos.'
  const nameFit=fit(name,95,48,934,2,800,BODY_FONT)
  const nameY=116+nameFit.size*.85
  const lastNameY=nameY+(nameFit.lines.length-1)*nameFit.size*1.12
  const titleTop=personalized?lastNameY+Math.max(82,nameFit.size*.38+55):180
  const titleFit=fitRightTitle(title,personalized?70:84,492,4,700,DISPLAY_FONT,690-titleTop)
  const titleY=titleTop+titleFit.size*.82
  const titleBottom=titleY+(titleFit.lines.length-1)*titleFit.size*1.06
  const heroTop=Math.max(222,titleTop-16)
  const heroHeight=752-heroTop
  const heroCy=heroTop+heroHeight*.51
  const heroR=Math.min(235,heroHeight*.49)
  const count=actions.length||1
  const actionSize=count===1?52:count===2?46:40
  const rows=actions.length?actions.map(a=>({id:a.id,symbol:a.symbol,lines:wrap(a.text,actionSize,768,650,BODY_FONT)})):[{id:'general',symbol:'heart',lines:wrap('La dignidad, el respeto y la igualdad nos unen.',actionSize,768,650,BODY_FONT)}]
  const step=350/count
  return <svg ref={svgRef} className="share-card poster-card" data-card-style="poster" data-card-layout={personalized?'named':'anonymous'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label={'Tarjeta estilo póster '+(personalized?'de '+name:'conmemorativa')+': '+title+'. '+actions.map(a=>a.text).join(' ')}>
    <rect width="1080" height="1350" fill={ink}/>
    <g className="poster-rays" aria-hidden="true">
      <path d="M1080 0V580L735 224Z" fill={accent} opacity=".22"/>
      <path d="M1080 150L1080 750L453 750Z" fill={accent} opacity=".18"/>
      <path d="M0 665Q360 820 1080 610V828H0Z" fill={accent}/>
      <path d="M0 730Q442 838 1080 681V846H0Z" fill={bg}/>
    </g>
    <RightsPattern ink={light}/>
    <g className="poster-heading">
      <CardText lines={['GACHETÁ · 10 DIC 2026']} x={70} y={61} size={30} weight={800} family={BODY_FONT} ink={light}/>
      <CardText lines={['Día Internacional de los Derechos Humanos']} x={70} y={98} size={27} weight={600} family={BODY_FONT} ink={light}/>
      <g transform="translate(966 76)" fill="none" stroke={light} strokeWidth="4" strokeLinecap="round">
        <circle r="36" opacity=".4"/><path d={motifs[right?.motif??'heart']??motifs.heart} transform="scale(1.65)" strokeWidth="2"/>
      </g>
    </g>
    {personalized&&<g className="poster-name" data-card-name="true">
      <CardText lines={nameFit.lines} x={70} y={nameY} size={nameFit.size} step={nameFit.size*1.12} weight={800} family={BODY_FONT} ink={light}/>
    </g>}
    <g className="poster-title">
      <CardText lines={[actions.length?'Mi compromiso con':'Un mensaje que nos une']} x={70} y={titleTop-14} size={29} weight={650} family={BODY_FONT} ink={bg}/>
      <g data-right-title="true" data-title-width="492"><CardText lines={titleFit.lines} x={66} y={titleY} size={titleFit.size} step={titleFit.size*1.06} weight={700} family={DISPLAY_FONT} ink={light}/></g>
      {titleBottom<610&&<g transform={'translate(126 '+Math.max(titleBottom+81,578)+')'} fill="none" stroke={light} strokeLinecap="round" strokeLinejoin="round">
        <path d="M-51 7Q-38 -43 9 -40Q54 -36 55 9Q47 46 7 49Q-36 45 -51 7Z" strokeWidth="2" strokeDasharray="3 8" opacity=".65"/>
        <path className="poster-seal-path" d={motifs[right?.motif??'heart']??motifs.heart} transform="scale(2.5)" strokeWidth="1.8" pathLength="1"/>
        <path d="M55 -37L59 -27L69 -23L59 -19L55 -9L51 -19L41 -23L51 -27Z" fill={bg} stroke="none"/>
      </g>}
    </g>
    <g className="poster-character">
      <circle cx="788" cy={heroCy} r={heroR} fill={bg}/>
      <circle cx="788" cy={heroCy} r={heroR+16} fill="none" stroke={light} strokeWidth="2" strokeDasharray="3 9" opacity=".65"/>
      {Array.from({length:8},(_,i)=><path key={i} d={'M'+(788-heroR*.8)+' '+(heroCy+heroR*.65+i*7)+'Q788 '+(heroCy+heroR*.3+i*7)+' '+(788+heroR*.8)+' '+(heroCy-heroR*.5+i*7)} stroke={ink} strokeWidth="1.8" opacity=".17" fill="none"/>)}
      <image data-card-image="true" href={image} x="544" y={heroTop} width="500" height={heroHeight} preserveAspectRatio="xMidYMid meet"/>
      <path d={'M '+(788+heroR*.76)+' '+(heroCy-heroR*.65)+' l 5 14 14 5 -14 5 -5 14 -5 -14 -14 -5 14 -5Z'} fill={light}/>
    </g>
    <path className="poster-wave" d="M0 770Q260 820 521 762T1080 752V1350H0Z" fill={light}/>
    <g className="poster-actions">
      {rows.map((row,i)=>{
        const center=808+step*(i+.5)
        const baseline=center-(row.lines.length-1)*actionSize*1.14/2+actionSize*.34
        return <g key={row.id} className="card-action-row" data-card-action={row.id} style={{'--card-delay':(950+i*120)+'ms'} as CSSProperties}>
          <g transform={'translate(132 '+center+') rotate('+(-9+i*9)+')'}>
            <g className="card-action-symbol" data-symbol={row.symbol}>
              <rect x="-49" y="-43" width="98" height="86" rx="25" fill={bg}/>
              <path d="M-40 31L34 -33" stroke={accent} strokeWidth="2" strokeDasharray="3 6" opacity=".45"/>
              <path className="card-action-stroke" d={motifs[row.symbol]??motifs.star} transform="scale(2.15)" pathLength="1" stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="37" cy="-32" r="6" fill={accent}/>
            </g>
          </g>
          <CardText lines={row.lines} x={205} y={baseline} size={actionSize} step={actionSize*1.14} weight={650} family={BODY_FONT} ink={ink}/>
        </g>
      })}
    </g>
    <g className="poster-footer">
      <CardText lines={[HASHTAG]} x={70} y={1209} size={36} weight={800} family={BODY_FONT} ink={ink}/>
      <g transform="translate(991 1196)" fill={accent}><path d="M0 -23L5 -5L23 0L5 5L0 23L-5 5L-23 0L-5 -5Z"/></g>
      <path d="M0 1240Q260 1225 540 1240T1080 1230V1350H0Z" fill="#fff"/>
      <g className="card-brands" aria-label="Alcaldía de Gachetá y Escuela de Liderazgo y Cultura Ciudadana">
        <image data-card-logo="alcaldia" href={logos[0]} x="152" y="1244" width="320" height="94" preserveAspectRatio="xMidYMid meet"/>
        <image data-card-logo="escuela" href={logos[1]} x="608" y="1244" width="320" height="94" preserveAspectRatio="xMidYMid meet"/>
      </g>
    </g>
  </svg>
}

/** Un collage de papel: tipografía protagonista, recortes de color y una
 *  pequeña colección de acciones. Todas las coordenadas son exportables. */
export function CollageCard({svgRef,right,name,actions,image,logos}:Props){
  const ink=right?.foreground??'#164638', bg=right?.background??'#e7d8a6', light=right?.light??'#f8edce', accent=right?.accent??'#57917b'
  const paper='#fff9e9'
  const personalized=Boolean(name.trim())
  const title=right?.title??'Diferentes historias. Los mismos derechos.'
  const nameFit=fit(name,98,42,936,2,800,BODY_FONT)
  const nameY=132+nameFit.size*.88
  const nameBottom=nameY+(nameFit.lines.length-1)*nameFit.size*1.08
  const heroTop=personalized?Math.max(315,nameBottom+64):205
  const heroBottom=740
  const heroHeight=heroBottom-heroTop
  const heroCy=heroTop+heroHeight*.52
  const titleFit=fitRightTitle(title,personalized?72:82,445,4,700,DISPLAY_FONT,heroBottom-heroTop-76)
  const titleY=heroTop+64+titleFit.size*.83
  const titleBottom=titleY+(titleFit.lines.length-1)*titleFit.size*1.07
  const items=actions.length?actions:[{id:'general',label:'Dignidad',symbol:'heart',text:'La dignidad, el respeto y la igualdad nos unen.'}]
  const count=items.length
  const gap=18
  const tileWidth=(936-gap*(count-1))/count
  const tiles=items.map(item=>({...item,fit:fit(item.text,count===1?51:count===2?42:34,24,tileWidth-42,count===3?6:4,650,BODY_FONT)}))
  return <svg ref={svgRef} className="share-card collage-card" data-card-style="collage" data-card-layout={personalized?'named':'anonymous'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label={'Tarjeta estilo collage '+(personalized?'de '+name:'conmemorativa')+': '+title+'. '+actions.map(a=>a.text).join(' ')}>
    <rect width="1080" height="1350" fill={paper}/>
    <g className="collage-paper-cut">
      <path d="M0 0H1080V151L891 170L722 151L512 167L325 148L147 164L0 147Z" fill={bg}/>
      <path d={'M0 '+(heroTop+34)+'L463 '+(heroTop-27)+'L548 735L0 777Z'} fill={bg}/>
      <path d={'M0 '+(heroTop+98)+'L410 '+(heroTop+12)+'L488 713L0 771Z'} fill={accent} opacity=".19"/>
      <path d="M0 770L193 748L413 763L643 745L832 768L1080 750V1238H0Z" fill={light}/>
    </g>
    <RightsPattern ink={ink}/>
    <g className="collage-heading">
      <CardText lines={['GACHETÁ · 10 DE DICIEMBRE DE 2026']} x={70} y={65} size={30} weight={800} family={BODY_FONT} ink={ink}/>
      <CardText lines={['Día Internacional de los Derechos Humanos']} x={70} y={104} size={29} weight={600} family={BODY_FONT} ink={ink}/>
      <g transform="translate(986 77)" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M-23 0H23M0 -23V23M-16 -16L16 16M16 -16L-16 16"/>
        <circle r="30" strokeWidth="1.6" strokeDasharray="2 5"/>
      </g>
    </g>
    {personalized&&<g className="collage-name" data-card-name="true">
      <CardText lines={nameFit.lines} x={70} y={nameY} size={nameFit.size} step={nameFit.size*1.08} weight={800} family={BODY_FONT} ink={ink}/>
      <path className="collage-underline" d={'M72 '+(nameBottom+18)+'Q170 '+(nameBottom+28)+' 280 '+(nameBottom+14)} stroke={accent} strokeWidth="8" strokeLinecap="round" pathLength="1" fill="none"/>
    </g>}
    <g className="collage-character">
      <path d={'M55 '+(heroTop+36)+'L448 '+(heroTop+12)+'L481 '+(heroBottom-23)+'L84 '+heroBottom+'Z'} fill={paper} stroke={ink} strokeWidth="2" opacity=".95"/>
      <ellipse cx="266" cy={heroCy} rx={Math.min(175,heroHeight*.39)} ry={Math.min(190,heroHeight*.43)} fill={bg}/>
      <g fill="none" stroke={accent} strokeWidth="2.5" opacity=".6">
        {Array.from({length:4},(_,i)=><ellipse key={i} cx="266" cy={heroCy} rx={Math.min(179,heroHeight*.38)+i*9} ry={Math.min(164,heroHeight*.37)+i*9} transform={'rotate('+(-30+i*20)+' 266 '+heroCy+')'}/>)}
      </g>
      <image data-card-image="true" href={image} x="72" y={heroTop+12} width="397" height={heroHeight-27} preserveAspectRatio="xMidYMid meet"/>
      <g transform={'translate(88 '+(heroTop+39)+') rotate(-13)'}><path d="M-35 -13L49 -13L44 15L-30 15Z" fill={accent} opacity=".9"/><path d="M-22 -7H35M-21 0H31M-20 7H34" stroke={paper} strokeWidth="1.5" opacity=".6"/></g>
      <g transform={'translate(456 '+(heroBottom-48)+') rotate(12)'} fill={ink}><path className="collage-star" d="M0 -32L7 -8L32 0L7 8L0 32L-7 8L-32 0L-7 -8Z"/></g>
    </g>
    <g className="collage-title">
      <CardText lines={[actions.length?'Mi compromiso con':'Un mensaje que nos une']} x={559} y={heroTop+50} size={28} weight={700} family={BODY_FONT} ink={ink}/>
      <g data-right-title="true" data-title-width="445"><CardText lines={titleFit.lines} x={555} y={titleY} size={titleFit.size} step={titleFit.size*1.07} weight={700} family={DISPLAY_FONT} ink={ink}/></g>
      {titleBottom+93<heroBottom&&<g transform={'translate(604 '+(titleBottom+72)+')'} stroke={ink} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M-33 -30Q15 -48 39 -15Q52 19 19 39Q-18 49 -40 16Q-51 -9 -33 -30Z" fill={bg} stroke="none"/>
        <path className="collage-motif-line" d={motifs[right?.motif??'heart']??motifs.heart} pathLength="1" transform="scale(2.05)" strokeWidth="1.8"/>
        <path d="M58 -25l39 -17M63 -9l47 2M59 8l36 20" stroke={accent} strokeWidth="3.5"/>
      </g>}
    </g>
    <g className="collage-actions">
      {tiles.map((item,i)=>{
        const x=72+i*(tileWidth+gap), cx=x+tileWidth/2
        const textCenter=1037
        const baseline=textCenter-(item.fit.lines.length-1)*item.fit.size*1.17/2+item.fit.size*.34
        return <g key={item.id} className="collage-tile" data-card-action={item.id} style={{'--card-delay':(720+i*150)+'ms'} as CSSProperties}>
          <path d={'M'+x+' 815L'+(x+tileWidth)+' 804L'+(x+tileWidth-3)+' 1152L'+(x+3)+' 1159Z'} fill={paper}/>
          <path d={'M'+(cx-30)+' 802L'+(cx+30)+' 798L'+(cx+32)+' 822L'+(cx-28)+' 827Z'} fill={accent} opacity=".65"/>
          <g transform={'translate('+cx+' 893)'} data-symbol={item.symbol}>
            <path d="M0 -46Q37 -47 45 -10Q55 24 22 43Q-12 55 -38 28Q-60 -8 -32 -37Q-21 -48 0 -46Z" fill={bg}/>
            <path className="collage-motif-line" d={motifs[item.symbol]??motifs.star} pathLength="1" transform="scale(2.35)" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </g>
          <CardText lines={item.fit.lines} x={cx} y={baseline} size={item.fit.size} step={item.fit.size*1.17} weight={650} family={BODY_FONT} ink={ink} anchor="middle"/>
        </g>
      })}
    </g>
    <g className="collage-footer">
      <CardText lines={[HASHTAG]} x={540} y={1207} size={39} weight={800} family={BODY_FONT} ink={ink} anchor="middle"/>
      <path d="M0 1240L192 1227L363 1240L543 1229L729 1241L891 1229L1080 1240V1350H0Z" fill="#fff"/>
      <g className="card-brands" aria-label="Alcaldía de Gachetá y Escuela de Liderazgo y Cultura Ciudadana">
        <image data-card-logo="alcaldia" href={logos[0]} x="152" y="1244" width="320" height="94" preserveAspectRatio="xMidYMid meet"/>
        <image data-card-logo="escuela" href={logos[1]} x="608" y="1244" width="320" height="94" preserveAspectRatio="xMidYMid meet"/>
      </g>
    </g>
  </svg>
}

/** Manifiesto: cartel tipográfico de gran formato, una arcada para el
 * personaje y un recorrido de acciones con iconos conectados. */
export function ManifestoCard({svgRef,right,name,actions,image,logos}:Props){
  const ink=right?.foreground??'#164638', bg=right?.background??'#e7d8a6', light=right?.light??'#f8edce', accent=right?.accent??'#57917b'
  const named=Boolean(name.trim())
  const title=right?.title??'Diferentes historias. Los mismos derechos.'
  const nameFit=fit(name,92,42,936,2,700,DISPLAY_FONT)
  const nameY=126+nameFit.size*.86
  const nameBottom=nameY+(nameFit.lines.length-1)*nameFit.size*1.06
  const bandTop=named?nameBottom+38:134
  const titleFit=fitRightTitle(title,named?92:112,936,3,800,BODY_FONT,205)
  const titleY=bandTop+84+titleFit.size*.84
  const bandBottom=titleY+(titleFit.lines.length-1)*titleFit.size*1.08+40
  const artTop=bandBottom+28
  const artBottom=1150
  const artHeight=artBottom-artTop
  const artCenter=artTop+artHeight*.5
  const items=actions.length?actions:[{id:'general',symbol:'heart',text:'La dignidad, el respeto y la igualdad nos unen.'}]
  const count=items.length
  const step=artHeight/count
  const actionX=620
  const rows=items.map(item=>({...item,fit:fitRightTitle(item.text,count===1?46:count===2?39:34,380,4,650,DISPLAY_FONT,step-24)}))
  return <svg ref={svgRef} className="share-card manifesto-card" data-card-style="manifesto" data-card-layout={named?'named':'anonymous'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label={'Tarjeta estilo manifiesto '+(named?'de '+name:'conmemorativa')+': '+title+'. '+actions.map(a=>a.text).join(' ')}>
    <rect width="1080" height="1350" fill={light}/>
    <g className="manifesto-geometry" aria-hidden="true">
      <path d="M0 0H1080V124H0Z" fill={bg}/>
      <path d={'M0 '+artTop+'H496V1155H0Z'} fill={bg} opacity=".63"/>
      <path d={'M0 '+(artTop+artHeight*.67)+'Q260 '+(artTop+artHeight*.48)+' 496 1155H0Z'} fill={accent} opacity=".28"/>
      <path d="M0 1155H1080V1240H0Z" fill={ink}/>
    </g>
    <RightsPattern ink={ink}/>
    <g className="manifesto-heading">
      <CardText lines={['GACHETÁ · 10 DICIEMBRE 2026']} x={72} y={59} size={30} weight={800} family={BODY_FONT} ink={ink}/>
      <CardText lines={['Día Internacional de los Derechos Humanos']} x={72} y={100} size={29} weight={600} family={DISPLAY_FONT} ink={ink}/>
      <g transform="translate(980 65)" fill={ink}>
        {Array.from({length:8},(_,i)=><path key={i} d="M-5 -9L0 -38L5 -9L0 -3Z" transform={'rotate('+i*45+')'}/>)}
        <circle r="7"/>
      </g>
    </g>
    {named&&<g className="manifesto-name" data-card-name="true">
      <CardText lines={nameFit.lines} x={72} y={nameY} size={nameFit.size} step={nameFit.size*1.06} weight={700} family={DISPLAY_FONT} ink={ink}/>
    </g>}
    <g className="manifesto-band">
      <path d={'M0 '+bandTop+'H1080V'+(bandBottom-20)+'L0 '+bandBottom+'Z'} fill={ink}/>
      <path d={'M1010 '+bandTop+'H1080V'+(bandTop+60)+'Z'} fill={accent}/>
      <CardText lines={[actions.length?'Mi compromiso con':'Un mensaje que nos une']} x={72} y={bandTop+52} size={32} weight={650} family={DISPLAY_FONT} ink={bg}/>
      <g data-right-title="true" data-title-width="936">
        <CardText lines={titleFit.lines} x={72} y={titleY} size={titleFit.size} step={titleFit.size*1.08} weight={800} family={BODY_FONT} ink={light}/>
      </g>
    </g>
    <g className="manifesto-portrait">
      <path d={'M72 '+(artBottom-32)+'V'+(artTop+artHeight*.44)+'A176 '+(artHeight*.44-10)+' 0 0 1 424 '+(artTop+artHeight*.44)+'V'+(artBottom-32)+'Z'} fill={accent} opacity=".7"/>
      <path d={'M56 '+(artBottom-18)+'V'+(artTop+artHeight*.44)+'A192 '+(artHeight*.44+6)+' 0 0 1 440 '+(artTop+artHeight*.44)+'V'+(artBottom-18)} fill="none" stroke={ink} strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round"/>
      <g transform={'translate(248 '+artCenter+')'} stroke={light} strokeWidth="2" fill="none" opacity=".72">
        {Array.from({length:6},(_,i)=><circle key={i} r={46+i*21}/>)}
      </g>
      <image data-card-image="true" href={image} x="55" y={artTop+12} width="390" height={artHeight-34} preserveAspectRatio="xMidYMid meet"/>
      <g transform={'translate(434 '+(artTop+46)+')'} fill={ink}><path className="manifesto-spark" d="M0 -27L6 -7L27 0L6 7L0 27L-6 7L-27 0L-6 -7Z"/></g>
    </g>
    <g className="manifesto-actions">
      {count>1&&<path className="manifesto-route" d={'M548 '+(artTop+step*.5)+'V'+(artTop+step*(count-.5))} stroke={accent} strokeWidth="4" strokeDasharray="3 9" strokeLinecap="round" fill="none"/>}
      {rows.map((row,i)=>{
        const center=artTop+step*(i+.5)
        const baseline=center-(row.fit.lines.length-1)*row.fit.size*1.12/2+row.fit.size*.34
        return <g key={row.id} className="manifesto-action" data-card-action={row.id} style={{'--card-delay':(850+i*160)+'ms'} as CSSProperties}>
          <g transform={'translate(548 '+center+')'} data-symbol={row.symbol}>
            <circle r="45" fill={bg}/>
            <circle r="49" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="3 7"/>
            <path className="manifesto-icon" d={motifs[row.symbol]??motifs.star} transform="scale(2.2)" pathLength="1" stroke={ink} strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <CardText lines={row.fit.lines} x={actionX} y={baseline} size={row.fit.size} step={row.fit.size*1.12} weight={650} family={DISPLAY_FONT} ink={ink}/>
        </g>
      })}
    </g>
    <g className="manifesto-footer">
      <CardText lines={[HASHTAG]} x={540} y={1210} size={43} weight={800} family={BODY_FONT} ink={light} anchor="middle"/>
      {[-1,1].map(sign=><g key={sign} transform={'translate('+(540+sign*393)+' 1197)'} fill={bg}><path d="M0 -19L5 -5L19 0L5 5L0 19L-5 5L-19 0L-5 -5Z"/></g>)}
      <rect x="0" y="1240" width="1080" height="110" fill="#fff"/>
      <g className="card-brands" aria-label="Alcaldía de Gachetá y Escuela de Liderazgo y Cultura Ciudadana">
        <image data-card-logo="alcaldia" href={logos[0]} x="152" y="1244" width="320" height="94" preserveAspectRatio="xMidYMid meet"/>
        <image data-card-logo="escuela" href={logos[1]} x="608" y="1244" width="320" height="94" preserveAspectRatio="xMidYMid meet"/>
      </g>
    </g>
  </svg>
}

/** Una carta celeste: cada derecho forma parte de la misma constelación.
 *  El dibujo usa sólo SVG y los recursos existentes; sin filtros pesados. */
export function ConstellationCard({svgRef,right,name,actions,image,logos}:Props){
  const night='#122C36', deep='#0C2028', cream='#FFF7E4'
  const glow=right?.background??'#F4D36E', accent=right?.accent??'#79A995'
  const named=Boolean(name.trim())
  const title=right?.title??'Diferentes historias. Los mismos derechos.'
  const nameFit=fit(name,86,42,936,2,700,DISPLAY_FONT)
  const nameY=135+nameFit.size*.84
  const nameBottom=nameY+(nameFit.lines.length-1)*nameFit.size*1.04
  const labelY=named?nameBottom+52:158
  const titleFit=fitRightTitle(title,named?65:90,930,2,800,BODY_FONT,176)
  const titleY=labelY+titleFit.size*.94+16
  const titleBottom=titleY+(titleFit.lines.length-1)*titleFit.size*1.06
  const orbitTop=titleBottom+32
  const orbitBottom=824
  const orbitHeight=orbitBottom-orbitTop
  const cy=orbitTop+orbitHeight*.5
  const rx=418, ry=orbitHeight*.42
  const nodes=rights.map((item,i)=>{
    const angle=(i/rights.length)*Math.PI*2-Math.PI/2
    return {item,x:540+Math.cos(angle)*rx,y:cy+Math.sin(angle)*ry}
  })
  const items=actions.length?actions:[{id:'general',symbol:'heart',text:'La dignidad, el respeto y la igualdad nos unen.'}]
  const count=items.length
  const rowTop=851,rowBottom=1157,step=(rowBottom-rowTop)/count
  const rows=items.map(item=>({...item,fit:fitRightTitle(item.text,count===1?48:count===2?42:37,790,3,650,DISPLAY_FONT,step-15)}))
  const starPath='M0 -13L3 -3L13 0L3 3L0 13L-3 3L-13 0L-3 -3Z'
  return <svg ref={svgRef} className="share-card constellation-card" data-card-style="constellation" data-card-layout={named?'named':'anonymous'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label={'Tarjeta estilo Constelación '+(named?'de '+name:'conmemorativa')+': '+title+'. '+actions.map(a=>a.text).join(' ')}>
    <defs>
      <radialGradient id="constellation-halo" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor={accent} stopOpacity=".55"/><stop offset="1" stopColor={night} stopOpacity="0"/></radialGradient>
      <linearGradient id="constellation-sky" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor={night}/><stop offset="1" stopColor={deep}/></linearGradient>
    </defs>
    <rect width="1080" height="1350" fill="url(#constellation-sky)"/>
    <g className="constellation-field" aria-hidden="true">
      <ellipse cx="540" cy={cy} rx="530" ry={Math.max(150,orbitHeight*.7)} fill="url(#constellation-halo)"/>
      {Array.from({length:48},(_,i)=>{const x=32+(i*173+39)%1016,y=115+(i*137+21)%1055;return <circle key={i} cx={x} cy={y} r={i%7===0?3:1.5} fill={glow} opacity={i%7===0?.5:.18}/>})}
      <path d="M0 130Q540 -35 1080 130M0 1210Q540 1080 1080 1210" stroke={glow} strokeWidth="2" opacity=".14" fill="none"/>
      {[[79,133],[1001,130],[80,810],[1000,808],[75,1187],[1005,1187]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}><path d={starPath} fill={glow} opacity=".85"/></g>)}
    </g>
    <g className="constellation-heading">
      <CardText lines={['GACHETÁ · 10 DE DICIEMBRE DE 2026']} x={540} y={55} size={28} weight={800} family={BODY_FONT} ink={glow} anchor="middle"/>
      <CardText lines={['Día Internacional de los Derechos Humanos']} x={540} y={94} size={28} weight={600} family={DISPLAY_FONT} ink={cream} anchor="middle"/>
    </g>
    {named&&<g className="constellation-name" data-card-name="true">
      <CardText lines={nameFit.lines} x={540} y={nameY} size={nameFit.size} step={nameFit.size*1.04} weight={700} family={DISPLAY_FONT} ink={cream} anchor="middle"/>
    </g>}
    <g className="constellation-title">
      <CardText lines={[actions.length?'Mi compromiso con':'Un mensaje que nos une']} x={540} y={labelY} size={30} weight={600} family={DISPLAY_FONT} ink={cream} anchor="middle"/>
      <g data-right-title="true" data-title-width="930"><CardText lines={titleFit.lines} x={540} y={titleY} size={titleFit.size} step={titleFit.size*1.06} weight={800} family={BODY_FONT} ink={glow} anchor="middle"/></g>
    </g>
    <g className="constellation-orbits" aria-hidden="true" fill="none" stroke={glow}>
      <ellipse cx="540" cy={cy} rx={rx} ry={ry} strokeWidth="2.5" strokeDasharray="5 9" opacity=".7"/>
      <ellipse cx="540" cy={cy} rx={rx-40} ry={ry*.76} strokeWidth="1.4" opacity=".35"/>
      <path className="constellation-route" pathLength="1" d={nodes.map((node,i)=>(i?'L':'M')+node.x+' '+node.y).join(' ')+' Z'} strokeWidth="2.5" strokeLinejoin="round" opacity=".55"/>
      <path d={'M'+(540-rx)+' '+cy+' Q540 '+(cy-ry*.98)+' '+(540+rx)+' '+cy+' Q540 '+(cy+ry*.98)+' '+(540-rx)+' '+cy} strokeWidth="1.4" opacity=".28"/>
    </g>
    <g className="constellation-person">
      <ellipse cx="540" cy={cy} rx={Math.min(190,orbitHeight*.34)} ry={orbitHeight*.35} fill={glow} opacity=".16"/>
      <ellipse cx="540" cy={cy} rx={Math.min(197,orbitHeight*.36)} ry={orbitHeight*.37} fill="none" stroke={glow} strokeWidth="2" opacity=".5"/>
      <image data-card-image="true" href={image} x="312" y={cy-orbitHeight*.36} width="456" height={orbitHeight*.72} preserveAspectRatio="xMidYMid meet"/>
    </g>
    <g className="constellation-nodes" aria-hidden="true">
      {nodes.map(({item,x,y},i)=>{
        const active=item.id===right?.id
        return <g key={item.id} data-background-right={item.id} transform={'translate('+x+' '+y+')'}>
          <g className="constellation-node" style={{'--card-delay':(420+i*65)+'ms'} as CSSProperties}>
            <circle r={active?37:28} fill={active?glow:deep} stroke={glow} strokeWidth={active?3:1.5}/>
            {active&&<circle r="44" stroke={glow} fill="none" strokeDasharray="3 5" strokeWidth="2"/>}
            <path d={motifs[item.motif]??motifs.star} transform={'scale('+(active?1.4:1.06)+')'} fill="none" stroke={active?deep:glow} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
        </g>
      })}
    </g>
    <g className="constellation-actions">
      {rows.map((row,i)=>{
        const center=rowTop+step*(i+.5),flip=i%2===1
        const iconX=flip?946:134
        const baseline=center-(row.fit.lines.length-1)*row.fit.size*1.12/2+row.fit.size*.34
        return <g key={row.id} className="constellation-action" data-card-action={row.id} style={{'--card-delay':(1150+i*145)+'ms'} as CSSProperties}>
          <g transform={'translate('+iconX+' '+center+')'} data-symbol={row.symbol}>
            <circle r="35" fill={glow}/>
            <path d={motifs[row.symbol]??motifs.star} pathLength="1" className="constellation-action-icon" transform="scale(1.65)" stroke={deep} fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d={starPath} transform="translate(34 -33) scale(.65)" fill={glow}/>
          </g>
          <CardText lines={row.fit.lines} x={flip?875:205} y={baseline} size={row.fit.size} step={row.fit.size*1.12} weight={650} family={DISPLAY_FONT} ink={cream} anchor={flip?'end':'start'}/>
        </g>
      })}
    </g>
    <g className="constellation-footer">
      <CardText lines={[HASHTAG]} x={540} y={1208} size={40} weight={800} family={BODY_FONT} ink={glow} anchor="middle"/>
      <path d="M0 1250Q540 1219 1080 1250V1350H0Z" fill="#fff"/>
      <g className="card-brands" aria-label="Alcaldía de Gachetá y Escuela de Liderazgo y Cultura Ciudadana">
        <image data-card-logo="alcaldia" href={logos[0]} x="152" y="1248" width="320" height="90" preserveAspectRatio="xMidYMid meet"/>
        <image data-card-logo="escuela" href={logos[1]} x="608" y="1248" width="320" height="90" preserveAspectRatio="xMidYMid meet"/>
      </g>
    </g>
  </svg>
}

/** Paisaje gráfico original, inspirado en las montañas del Guavio.
 * El territorio abre la narración; la firma ocupa el centro, no la cabecera. */
export function RootsCard({svgRef,right,name,actions,image,logos}:Props){
  const ink=right?.foreground??'#164638', bg=right?.background??'#e7d8a6', light=right?.light??'#f8edce', accent=right?.accent??'#57917b'
  const named=Boolean(name.trim()), title=right?.title??'Diferentes historias. Los mismos derechos.'
  const titleFit=fitRightTitle(title,78,936,2,800,DISPLAY_FONT,174)
  const titleY=500+titleFit.size*.83
  const titleEnd=titleY+(titleFit.lines.length-1)*titleFit.size*1.08
  const nameFit=fit(name,66,34,936,2,700,DISPLAY_FONT)
  const nameY=titleEnd+43+nameFit.size*.8
  const nameEnd=nameY+(nameFit.lines.length-1)*nameFit.size*1.08
  const actionTop=named?Math.max(765,nameEnd+30):Math.max(674,titleEnd+48)
  const actionBottom=1110
  const items=actions.length?actions:[{id:'general',symbol:'heart',text:'La dignidad, el respeto y la igualdad nos unen.'}]
  const step=(actionBottom-actionTop)/items.length
  const rows=items.map(item=>({...item,fit:fitRightTitle(item.text,items.length===1?48:items.length===2?41:36,792,3,650,BODY_FONT,step-12)}))
  return <svg ref={svgRef} className="share-card roots-card" data-card-style="roots" data-card-layout={named?'named':'anonymous'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label={'Tarjeta Raíces '+(named?'de '+name:'conmemorativa')+': '+title+'. '+actions.map(a=>a.text).join(' ')}>
    <rect width="1080" height="1350" fill={light}/>
    <g className="roots-sky">
      <path d="M0 0H1080V490H0Z" fill={bg}/>
      <circle cx="770" cy="193" r="146" fill="#fff7df" opacity=".92"/>
      <circle cx="770" cy="193" r="161" stroke={ink} strokeWidth="2" fill="none" opacity=".27" strokeDasharray="3 8"/>
      <g stroke={ink} fill="none" strokeWidth="3" strokeLinecap="round" opacity=".48"><path d="M87 116q22 -20 44 0q22 -20 44 0M221 73q17 -15 34 0q17 -15 34 0M438 135q19 -16 38 0q19 -16 38 0"/></g>
    </g>
    <g className="roots-ridge roots-ridge-back">
      <path d="M0 279L139 151 256 238 384 98 533 243 648 158 821 280 934 146 1080 250V495H0Z" fill={accent} opacity=".63"/>
      <path d="M256 238L384 98 432 198 381 174 343 218 320 209Z M934 146L1002 194 951 185 922 202 897 190Z" fill={light} opacity=".45"/>
    </g>
    <g className="roots-ridge roots-ridge-front">
      <path d="M0 344Q164 230 311 301T595 318T862 303T1080 308V500H0Z" fill="#466a50"/>
      <path d="M0 405Q174 305 327 371T661 374T1080 355V500H0Z" fill="#729065"/>
      <path d="M0 462Q146 350 300 410T620 432T1080 400V500H0Z" fill="#a0af72"/>
      <path className="roots-road" d="M362 485Q573 403 426 371Q368 350 444 327Q502 307 458 284" pathLength="1" fill="none" stroke="#f5deb0" strokeWidth="22" strokeLinecap="round"/>
      <path d="M0 478Q186 455 382 477T782 480T1080 475V509H0Z" fill={light}/>
    </g>
    <g className="roots-village" aria-hidden="true">
      <g fill="#fff3d4" stroke="#40513e" strokeWidth="2" strokeLinejoin="round">
        <path d="M100 354V300L150 265 200 300V354Z"/><path d="M93 302L150 259 207 302Z" fill="#af6348"/>
        <path d="M136 354V322Q150 305 164 322V354Z" fill="#805940"/>
        <path d="M221 354V311H278V354Z"/><path d="M211 314L249 286 288 314Z" fill="#af6348"/>
        <path d="M295 354V278H338V354Z"/><path d="M289 279L316 236 344 279Z" fill="#af6348"/>
        <path d="M305 315h22v39h-22z" fill="#805940"/><path d="M316 236V222M309 229h14" fill="none"/>
      </g>
      <g stroke="#315c40" strokeWidth="3" fill="#779664">
        {[35,69,373,405].map((x,i)=><g key={i} transform={'translate('+x+' '+(386-i%2*19)+')'}><path d="M0 0V-38"/><path d="M0 -66L-21 -27H21Z"/></g>)}
      </g>
    </g>
    <g className="roots-person">
      <ellipse cx="801" cy="461" rx="145" ry="20" fill="#153e33" opacity=".22"/>
      <image data-card-image="true" href={image} x="563" y="37" width="480" height="428" preserveAspectRatio="xMidYMax meet"/>
    </g>
    <RightsPattern ink={ink}/>
    <g className="roots-title">
      <CardText lines={[actions.length?'Desde Gachetá, mi compromiso con':'Desde Gachetá, un mensaje que nos une']} x={72} y={494} size={29} weight={700} family={BODY_FONT} ink={ink}/>
      <g data-right-title="true" data-title-width="936"><CardText lines={titleFit.lines} x={72} y={titleY} size={titleFit.size} step={titleFit.size*1.08} weight={800} family={DISPLAY_FONT} ink={ink}/></g>
    </g>
    {named&&<g className="roots-name" data-card-name="true">
      <CardText lines={nameFit.lines} x={1008} y={nameY} size={nameFit.size} step={nameFit.size*1.08} weight={700} family={DISPLAY_FONT} ink={ink} anchor="end"/>
    </g>}
    <g className="roots-actions">
      {rows.map((row,i)=>{
        const center=actionTop+step*(i+.5),baseline=center-(row.fit.lines.length-1)*row.fit.size*1.12/2+row.fit.size*.34
        return <g key={row.id} className="roots-action" data-card-action={row.id} style={{'--card-delay':(830+i*150)+'ms'} as CSSProperties}>
          <g transform={'translate(116 '+center+')'} data-symbol={row.symbol}>
            <path d="M0 -38Q34 -41 40 -7Q44 26 17 38Q-16 46 -35 17Q-48 -10 -22 -31Q-13 -38 0 -38Z" fill={bg}/>
            <path className="roots-icon" d={motifs[row.symbol]??motifs.star} pathLength="1" transform="scale(2)" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </g>
          <CardText lines={row.fit.lines} x={181} y={baseline} size={row.fit.size} step={row.fit.size*1.12} weight={650} family={BODY_FONT} ink={ink}/>
        </g>
      })}
    </g>
    <g className="roots-footer">
      <path d="M0 1120Q270 1096 540 1120T1080 1116V1240H0Z" fill={bg}/>
      <CardText lines={['10 DE DICIEMBRE · 2026']} x={72} y={1162} size={31} weight={800} family={BODY_FONT} ink={ink}/>
      <CardText lines={['Día Internacional de los Derechos Humanos']} x={72} y={1201} size={24} weight={650} family={BODY_FONT} ink={ink}/>
      <CardText lines={[HASHTAG]} x={1008} y={1162} size={30} weight={800} family={BODY_FONT} ink={ink} anchor="end"/>
      <rect y="1240" width="1080" height="110" fill="#fff"/>
      <g aria-label="Alcaldía de Gachetá y Escuela de Liderazgo y Cultura Ciudadana">
        <image data-card-logo="alcaldia" href={logos[0]} x="152" y="1244" width="320" height="94" preserveAspectRatio="xMidYMid meet"/>
        <image data-card-logo="escuela" href={logos[1]} x="608" y="1244" width="320" height="94" preserveAspectRatio="xMidYMid meet"/>
      </g>
    </g>
  </svg>
}

/** Correspondencia: una postal de compromiso, no un documento oficial.
 * Cabecera de marcas, sello ilustrado, mensaje manuscrito en espíritu
 * y nombre al pie como firma. La fecha pertenece al matasellos. */
export function PostcardCard({svgRef,right,name,actions,image,logos}:Props){
  const ink=right?.foreground??'#164638', bg=right?.background??'#e7d8a6', light=right?.light??'#f8edce', accent=right?.accent??'#57917b'
  const paper='#fffaf0', named=Boolean(name.trim())
  const title=right?.title??'Diferentes historias. Los mismos derechos.'
  const titleFit=fitRightTitle(title,76,494,4,800,BODY_FONT,310)
  const titleY=233+titleFit.size*.82
  const titleEnd=titleY+(titleFit.lines.length-1)*titleFit.size*1.08
  const nameFit=fitRightTitle(name,72,936,2,700,DISPLAY_FONT,125)
  const items=actions.length?actions:[{id:'general',symbol:'heart',text:'La dignidad, el respeto y la igualdad nos unen.'}]
  const actionTop=588,actionBottom=named?955:1102,step=(actionBottom-actionTop)/items.length
  const rows=items.map(item=>({...item,fit:fitRightTitle(item.text,items.length===1?52:items.length===2?44:39,790,3,600,DISPLAY_FONT,step-18)}))
  return <svg ref={svgRef} className="share-card postcard-card" data-card-style="postcard" data-card-layout={named?'named':'anonymous'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label={'Tarjeta Correspondencia '+(named?'de '+name:'conmemorativa')+': '+title+'. '+actions.map(a=>a.text).join(' ')}>
    <rect width="1080" height="1350" fill={paper}/>
    <g className="postcard-frame">
      <rect x="24" y="24" width="1032" height="1302" rx="12" fill="none" stroke={accent} strokeWidth="2"/>
      {Array.from({length:24},(_,i)=><g key={i} fill={i%2===0?ink:accent} opacity=".9">
        <path d={'M'+(33+i*42)+' 12h25l-14 12h-25Z'}/>
        <path d={'M'+(33+i*42)+' 1326h25l-14 12h-25Z'}/>
      </g>)}
      <path d="M44 1117Q280 1088 540 1117T1036 1117V1305H44Z" fill={bg} opacity=".82"/>
    </g>
    <RightsPattern ink={ink}/>
    <g className="postcard-brands">
      <rect x="45" y="40" width="990" height="106" fill="#fff"/>
      <image data-card-logo="alcaldia" href={logos[0]} x="76" y="51" width="285" height="85" preserveAspectRatio="xMidYMid meet"/>
      <image data-card-logo="escuela" href={logos[1]} x="719" y="51" width="285" height="85" preserveAspectRatio="xMidYMid meet"/>
      <g transform="translate(540 94)" stroke={ink} fill="none" strokeWidth="2"><path d="M-25 -15h50v30h-50zM-25 -15L0 4 25 -15"/><path d="M-25 15L-7 0M25 15L7 0"/></g>
    </g>
    <g className="postcard-title">
      <CardText lines={['DESDE GACHETÁ,']} x={72} y={192} size={30} weight={800} family={BODY_FONT} ink={ink}/>
      <CardText lines={[actions.length?'Mi compromiso con':'Un mensaje que nos une']} x={72} y={225} size={25} weight={650} family={DISPLAY_FONT} ink={ink}/>
      <g data-right-title="true" data-title-width="494"><CardText lines={titleFit.lines} x={72} y={titleY} size={titleFit.size} step={titleFit.size*1.08} weight={800} family={BODY_FONT} ink={ink}/></g>
      {titleEnd+62<556&&<g transform={'translate(110 '+(titleEnd+52)+')'} fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round"><path d={motifs[right?.motif??'heart']??motifs.heart} transform="scale(1.65)"/><path d="M48 -7h101M48 8h68" stroke={accent} opacity=".75"/></g>}
    </g>
    <g className="postcard-stamp">
      <g transform="rotate(5 818 357)">
        <rect x="617" y="169" width="402" height="376" rx="7" fill="#fff" stroke={ink} strokeWidth="2"/>
        {Array.from({length:12},(_,i)=><g key={i} fill={paper}><circle cx={632+i*34} cy="169" r="7"/><circle cx={632+i*34} cy="545" r="7"/></g>)}
        {Array.from({length:11},(_,i)=><g key={i} fill={paper}><circle cx="617" cy={184+i*34} r="7"/><circle cx="1019" cy={184+i*34} r="7"/></g>)}
        <rect x="639" y="191" width="358" height="332" fill={bg}/>
        <circle cx="818" cy="352" r="132" fill={light}/>
        <path d="M639 465Q818 399 997 465V523H639Z" fill={accent} opacity=".5"/>
        <image data-card-image="true" href={image} x="646" y="196" width="344" height="320" preserveAspectRatio="xMidYMid meet"/>
      </g>
      <g transform="translate(930 510)" fill="none" stroke={ink} opacity=".65" strokeWidth="3">
        <circle r="48"/><circle r="39" strokeDasharray="2 5"/>
        <path d="M-19 0L-6 13 20 -15" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        <path className="postcard-cancel" pathLength="1" d="M-48 -19Q-80 -35 -111 -19T-174 -19M-48 0Q-80 -16 -111 0T-174 0M-48 19Q-80 3 -111 19T-174 19"/>
      </g>
    </g>
    <g className="postcard-message">
      <CardText lines={[actions.length?'Mis acciones, todos los días:':'Un mensaje para compartir:']} x={72} y={574} size={32} weight={750} family={BODY_FONT} ink={ink}/>
      {rows.map((row,i)=>{
        const center=actionTop+step*(i+.5),baseline=center-(row.fit.lines.length-1)*row.fit.size*1.12/2+row.fit.size*.34
        return <g key={row.id} className="postcard-action" data-card-action={row.id} style={{'--card-delay':(780+i*150)+'ms'} as CSSProperties}>
          <g transform={'translate(111 '+center+')'} data-symbol={row.symbol}>
            <circle r="37" fill={light} stroke={accent} strokeWidth="2"/>
            <path className="postcard-icon" d={motifs[row.symbol]??motifs.star} pathLength="1" transform="scale(1.9)" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <CardText lines={row.fit.lines} x={178} y={baseline} size={row.fit.size} step={row.fit.size*1.12} weight={600} family={DISPLAY_FONT} ink={ink}/>
        </g>
      })}
    </g>
    {named&&<g className="postcard-signature" data-card-name="true">
      <CardText lines={['Con compromiso,']} x={72} y={989} size={27} weight={650} family={BODY_FONT} ink={ink}/>
      <CardText lines={nameFit.lines} x={72} y={1014+nameFit.size*.82} size={nameFit.size} step={nameFit.size*1.08} weight={700} family={DISPLAY_FONT} ink={ink}/>
      <path className="postcard-sign-line" pathLength="1" d={'M73 '+(1024+nameFit.size*(.82+(nameFit.lines.length-1)*1.08))+'q82 8 182 -3'} stroke={accent} strokeWidth="4" strokeLinecap="round" fill="none"/>
    </g>}
    <g className="postcard-footer">
      <g transform="translate(124 1238)" fill="none" stroke={ink} strokeWidth="2.4"><circle r="63"/><circle r="55" strokeDasharray="3 5"/><path d="M-42 -15H42M-42 19H42" opacity=".4"/></g>
      <CardText lines={['10·12']} x={124} y={1237} size={35} weight={800} family={DISPLAY_FONT} ink={ink} anchor="middle"/>
      <CardText lines={['2026']} x={124} y={1269} size={23} weight={700} family={BODY_FONT} ink={ink} anchor="middle"/>
      <CardText lines={['Día Internacional de los Derechos Humanos']} x={223} y={1230} size={29} weight={700} family={BODY_FONT} ink={ink}/>
      <CardText lines={[HASHTAG]} x={223} y={1271} size={32} weight={800} family={BODY_FONT} ink={ink}/>
    </g>
  </svg>
}

/* Las tres últimas piezas comparten recursos, no una plantilla visual.
 * Todas las coordenadas tipográficas son absolutas para mantener el PNG
 * idéntico a la composición SVG, sin depender de transformaciones de texto. */
function CollectionBrands({logos,y=1240}: {logos:Props['logos'];y?:number}){
  return <g aria-label="Alcaldía de Gachetá y Escuela de Liderazgo y Cultura Ciudadana">
    <rect x="0" y={y} width="1080" height="110" fill="#fff"/>
    <image data-card-logo="alcaldia" href={logos[0]} x="152" y={y+4} width="320" height="94" preserveAspectRatio="xMidYMid meet"/>
    <image data-card-logo="escuela" href={logos[1]} x="608" y={y+4} width="320" height="94" preserveAspectRatio="xMidYMid meet"/>
  </g>
}
function collectionItems(actions:Props['actions']){
  return actions.length?actions:[{id:'general',symbol:'heart',text:'La dignidad, el respeto y la igualdad nos unen.'}]
}
function collectionName(name:string,width:number,max:number,height:number){
  return fitRightTitle(name,max,width,2,700,DISPLAY_FONT,height)
}
function CollectionIcon({symbol,ink,scale=2,className}:{symbol:string;ink:string;scale?:number;className?:string}){
  return <path className={className} d={motifs[symbol]??motifs.star} transform={'scale('+scale+')'} pathLength="1" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
}

/** Mosaico: una retícula de azulejos contemporáneos. La identidad gráfica
 * surge de las piezas; los compromisos ocupan módulos propios. */
export function MosaicCard({svgRef,right,name,actions,image,logos}:Props){
  const ink=right?.foreground??'#164638',bg=right?.background??'#e7d8a6',light=right?.light??'#f8edce',accent=right?.accent??'#57917b'
  const named=Boolean(name.trim()),title=right?.title??'Diferentes historias. Los mismos derechos.'
  const titleFit=fitRightTitle(title,88,920,2,800,BODY_FONT,190)
  const titleY=87+titleFit.size*.85
  const items=collectionItems(actions)
  const nameFit=collectionName(name,920,76,116)
  const rowTop=346,rowBottom=named?980:1112,step=(rowBottom-rowTop)/items.length
  const rows=items.map(item=>({...item,fit:fitRightTitle(item.text,items.length===1?46:items.length===2?41:36,398,4,700,DISPLAY_FONT,step-77)}))
  return <svg ref={svgRef} className="share-card mosaic-card" data-card-style="mosaic" data-card-layout={named?'named':'anonymous'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label={'Tarjeta Mosaico '+(named?'de '+name:'conmemorativa')+': '+title+'. '+actions.map(a=>a.text).join(' ')}>
    <rect width="1080" height="1350" fill={light}/>
    <g className="mosaic-header">
      <rect x="32" y="32" width="1016" height="284" rx="26" fill={ink}/>
      <CardText lines={[actions.length?'MI COMPROMISO CON':'UN MENSAJE QUE NOS UNE']} x={80} y={83} size={29} weight={800} family={DISPLAY_FONT} ink={light}/>
      <g data-right-title="true" data-title-width="920"><CardText lines={titleFit.lines} x={80} y={titleY} size={titleFit.size} step={titleFit.size*1.08} weight={800} family={BODY_FONT} ink={light}/></g>
      <path d="M80 271h82m12 0h26m12 0h10" fill="none" stroke={bg} strokeWidth="5" strokeLinecap="round"/>
    </g>
    <g className="mosaic-portrait">
      <rect x="32" y="332" width="494" height="480" rx="26" fill={bg}/>
      <path d="M32 578Q32 332 279 332V578Z" fill={light} opacity=".78"/>
      <path d="M526 578Q526 812 279 812V578Z" fill={accent} opacity=".52"/>
      <circle cx="279" cy="568" r="179" fill={light} opacity=".78"/>
      <image data-card-image="true" href={image} x="53" y="349" width="452" height="446" preserveAspectRatio="xMidYMid meet"/>
      <path d="M69 743v33h33M490 401v-33h-33" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" opacity=".65"/>
    </g>
    <g className="mosaic-symbols">
      {rights.map((r,i)=>{
        const col=i%6,row=Math.floor(i/6),x=32+col*83,y=828+row*76,active=r.id===right?.id
        return <g key={r.id} data-background-right={r.id} transform={'translate('+x+' '+y+')'}>
          <g className="mosaic-tile" style={{'--card-delay':(250+i*50)+'ms'} as CSSProperties}>
            <rect width="79" height="72" rx="13" fill={active?ink:i%3===0?bg:accent} opacity={active?1:i%3===0?.9:.32}/>
            <g transform="translate(39.5 36)"><CollectionIcon symbol={r.motif} ink={active?light:ink} scale={1.35}/></g>
          </g>
        </g>
      })}
      <g transform="translate(486 940)" fill={ink}><path d="M0 -18L4 -4L18 0L4 4L0 18L-4 4L-18 0L-4 -4Z"/></g>
    </g>
    <g className="mosaic-actions">
      {rows.map((row,i)=>{
        const top=rowTop+step*i,center=top+step*.5,baseline=center+23-(row.fit.lines.length-1)*row.fit.size*1.12/2+row.fit.size*.34
        return <g key={row.id} className="mosaic-action" data-card-action={row.id} style={{'--card-delay':(600+i*155)+'ms'} as CSSProperties}>
          <rect x="542" y={top-14} width="506" height={step-14} rx="26" fill={i%2===0?bg:'#fff'} opacity=".94"/>
          <g transform={'translate(795 '+(center-32-row.fit.lines.length*row.fit.size*.49)+')'} data-symbol={row.symbol}>
            <circle r="29" fill={light}/><CollectionIcon symbol={row.symbol} ink={ink} scale={1.45} className="collection-draw"/>
          </g>
          <CardText lines={row.fit.lines} x={795} y={baseline} size={row.fit.size} step={row.fit.size*1.12} weight={700} family={DISPLAY_FONT} ink={ink} anchor="middle"/>
        </g>
      })}
    </g>
    {named?<g className="mosaic-name" data-card-name="true">
      <rect x="32" y="994" width="1016" height="132" rx="26" fill={ink}/>
      <CardText lines={nameFit.lines} x={540} y={1060-(nameFit.lines.length-1)*nameFit.size*1.04/2+nameFit.size*.34} size={nameFit.size} step={nameFit.size*1.04} weight={700} family={DISPLAY_FONT} ink={light} anchor="middle"/>
    </g>:<g className="mosaic-name">
      <CardText lines={['Diferentes historias.','Los mismos derechos.']} x={52} y={1026} size={34} weight={700} family={DISPLAY_FONT} ink={ink}/>
    </g>}
    <g className="collection-footer">
      <CardText lines={['10 DE DICIEMBRE · 2026']} x={48} y={1167} size={30} weight={800} family={BODY_FONT} ink={ink}/>
      <CardText lines={['Día Internacional de los Derechos Humanos']} x={48} y={1207} size={24} weight={650} family={BODY_FONT} ink={ink}/>
      <CardText lines={[HASHTAG]} x={1032} y={1167} size={30} weight={800} family={DISPLAY_FONT} ink={ink} anchor="end"/>
      <CollectionBrands logos={logos}/>
    </g>
  </svg>
}

/** Trama: cintas de color entrelazadas, inspiradas en la unión. El nombre
 * queda al centro izquierda y el derecho se lee al final de la trayectoria. */
export function RibbonCard({svgRef,right,name,actions,image,logos}:Props){
  const ink=right?.foreground??'#164638',bg=right?.background??'#e7d8a6',light=right?.light??'#f8edce',accent=right?.accent??'#57917b'
  const named=Boolean(name.trim()),title=right?.title??'Diferentes historias. Los mismos derechos.'
  const titleFit=fitRightTitle(title,84,944,2,800,BODY_FONT,190)
  const nameFit=collectionName(name,490,76,164)
  const items=collectionItems(actions)
  const step=334/items.length
  const rows=items.map(item=>({...item,fit:fitRightTitle(item.text,items.length===1?50:items.length===2?44:37,820,3,650,BODY_FONT,step-14)}))
  return <svg ref={svgRef} className="share-card ribbon-card" data-card-style="ribbon" data-card-layout={named?'named':'anonymous'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label={'Tarjeta Trama '+(named?'de '+name:'conmemorativa')+': '+title+'. '+actions.map(a=>a.text).join(' ')}>
    <rect width="1080" height="1350" fill={light}/>
    <g className="ribbon-weave" aria-hidden="true">
      <path d="M0 0H1080V469Q860 529 610 431T0 467Z" fill={bg}/>
      <path className="ribbon-flow" d="M-120 340C160 40 270 560 568 315S935 75 1170 280" stroke={ink} strokeWidth="132" fill="none" opacity=".13" pathLength="1"/>
      <path className="ribbon-flow ribbon-flow-second" d="M-120 178C141 480 300 22 564 186S909 511 1190 153" stroke={accent} strokeWidth="116" fill="none" opacity=".46" pathLength="1"/>
      <path d="M-20 434Q180 344 383 457T1100 424V502H0Z" fill={light}/>
      <g transform="translate(809 245)" fill={light}><circle r="196"/><circle r="212" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="3 9" opacity=".6"/></g>
    </g>
    <g className="ribbon-date">
      <CardText lines={['10 DIC · 2026']} x={64} y={67} size={34} weight={800} family={DISPLAY_FONT} ink={ink}/>
      <CardText lines={['Día Internacional de los','Derechos Humanos']} x={64} y={106} size={27} step={33} weight={650} family={BODY_FONT} ink={ink}/>
    </g>
    {named?<g className="ribbon-name" data-card-name="true">
      <CardText lines={nameFit.lines} x={64} y={260-(nameFit.lines.length-1)*nameFit.size*1.08/2+nameFit.size*.34} size={nameFit.size} step={nameFit.size*1.08} weight={700} family={DISPLAY_FONT} ink={ink}/>
    </g>:<g className="ribbon-name">
      <CardText lines={['Nos une','la dignidad.']} x={64} y={230} size={64} step={69} weight={700} family={DISPLAY_FONT} ink={ink}/>
    </g>}
    <g className="ribbon-person">
      <image data-card-image="true" href={image} x="568" y="38" width="470" height="411" preserveAspectRatio="xMidYMid meet"/>
    </g>
    <g className="ribbon-symbols">
      {rights.map((r,i)=>{
        const x=64+i*95.2,y=477+(i%2?8:-8),active=r.id===right?.id
        return <g key={r.id} data-background-right={r.id} transform={'translate('+x+' '+y+')'}>
          <g className="ribbon-symbol" style={{'--card-delay':(350+i*55)+'ms'} as CSSProperties}>
            <circle r={active?33:26} fill={active?ink:bg} stroke={ink} strokeWidth="1.5"/>
            <CollectionIcon symbol={r.motif} ink={active?light:ink} scale={active?1.35:1.08}/>
          </g>
        </g>
      })}
    </g>
    <g className="ribbon-actions">
      {rows.map((row,i)=>{
        const center=527+step*(i+.5),flip=i%2===1,baseline=center-(row.fit.lines.length-1)*row.fit.size*1.12/2+row.fit.size*.34
        return <g key={row.id} className="ribbon-action" data-card-action={row.id} style={{'--card-delay':(760+i*145)+'ms'} as CSSProperties}>
          <g transform={'translate('+(flip?982:98)+' '+center+')'} data-symbol={row.symbol}>
            <path d="M-36 -36H36V15L0 42L-36 15Z" fill={bg}/>
            <CollectionIcon symbol={row.symbol} ink={ink} scale={1.9} className="collection-draw"/>
          </g>
          <CardText lines={row.fit.lines} x={flip?921:160} y={baseline} size={row.fit.size} step={row.fit.size*1.12} weight={650} family={BODY_FONT} ink={ink} anchor={flip?'end':'start'}/>
        </g>
      })}
    </g>
    <g className="ribbon-title">
      <path d="M0 882Q180 844 395 882T790 878T1080 872V1240H0Z" fill={ink}/>
      <path d="M0 882Q180 844 395 882T790 878T1080 872" stroke={accent} strokeWidth="9" fill="none"/>
      <CardText lines={[actions.length?'Mi compromiso con':'Un mensaje que nos une']} x={68} y={942} size={32} weight={650} family={DISPLAY_FONT} ink={light}/>
      <g data-right-title="true" data-title-width="944"><CardText lines={titleFit.lines} x={68} y={966+titleFit.size*.85} size={titleFit.size} step={titleFit.size*1.08} weight={800} family={BODY_FONT} ink={light}/></g>
      <CardText lines={[HASHTAG]} x={1012} y={1204} size={36} weight={800} family={DISPLAY_FONT} ink={light} anchor="end"/>
      <path d="M68 1190h80m15 0h26m15 0h8" stroke={bg} strokeWidth="4" strokeLinecap="round"/>
    </g>
    <g className="collection-footer"><CollectionBrands logos={logos}/></g>
  </svg>
}

/** Portada: lenguaje de revista de diseño, fecha monumental y retrato
 * desplazado hacia el borde. Los compromisos se leen en una columna. */
export function CoverCard({svgRef,right,name,actions,image,logos}:Props){
  const ink=right?.foreground??'#164638',bg=right?.background??'#e7d8a6',light=right?.light??'#f8edce',accent=right?.accent??'#57917b'
  const named=Boolean(name.trim()),title=right?.title??'Diferentes historias. Los mismos derechos.'
  const titleFit=fitRightTitle(title,84,654,3,800,DISPLAY_FONT,267)
  const items=collectionItems(actions)
  const nameFit=collectionName(name,948,82,137)
  const step=(named?1012:1116)-427
  const rowHeight=step/items.length
  const rows=items.map(item=>({...item,fit:fitRightTitle(item.text,items.length===1?52:items.length===2?46:40,455,4,650,BODY_FONT,rowHeight-94)}))
  return <svg ref={svgRef} className="share-card cover-card" data-card-style="cover" data-card-layout={named?'named':'anonymous'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label={'Tarjeta Portada '+(named?'de '+name:'conmemorativa')+': '+title+'. '+actions.map(a=>a.text).join(' ')}>
    <rect width="1080" height="1350" fill={light}/>
    <g className="cover-masthead">
      <rect width="1080" height="105" fill={ink}/>
      <CardText lines={['DERECHOS HUMANOS']} x={64} y={69} size={49} weight={800} family={DISPLAY_FONT} ink={light}/>
      <CardText lines={['GACHETÁ']} x={1016} y={67} size={32} weight={800} family={BODY_FONT} ink={light} anchor="end"/>
      <rect x="32" y="125" width="278" height="274" rx="4" fill={bg}/>
      <CardText lines={['10']} x={171} y={278} size={172} weight={800} family={DISPLAY_FONT} ink={ink} anchor="middle"/>
      <CardText lines={['DICIEMBRE']} x={171} y={331} size={31} weight={800} family={BODY_FONT} ink={ink} anchor="middle"/>
      <CardText lines={['2026']} x={171} y={374} size={34} weight={700} family={DISPLAY_FONT} ink={ink} anchor="middle"/>
    </g>
    <g className="cover-title">
      <CardText lines={[actions.length?'Mi compromiso con':'Un mensaje que nos une']} x={345} y={158} size={30} weight={650} family={BODY_FONT} ink={ink}/>
      <g data-right-title="true" data-title-width="654"><CardText lines={titleFit.lines} x={345} y={178+titleFit.size*.85} size={titleFit.size} step={titleFit.size*1.08} weight={800} family={DISPLAY_FONT} ink={ink}/></g>
    </g>
    <g className="cover-art">
      <path d="M587 428H1080V1115H558L603 891L553 676Z" fill={bg}/>
      <circle cx="835" cy="718" r="213" fill={accent} opacity=".37"/>
      <circle cx="835" cy="718" r="231" fill="none" stroke={ink} strokeWidth="2" opacity=".43"/>
      <path d="M583 976L1080 467M659 1072L1080 630" fill="none" stroke={light} strokeWidth="23" opacity=".6"/>
      <image data-card-image="true" href={image} x="569" y="462" width="491" height={named?425:520} preserveAspectRatio="xMidYMid meet"/>
      <g transform="translate(1014 454)" fill={ink}><path d="M0 -22L5 -5L22 0L5 5L0 22L-5 5L-22 0L-5 -5Z"/></g>
    </g>
    <g className="cover-rights">
      {rights.map((r,i)=>{
        const x=613+(i%6)*78,y=(named?926:1010)+Math.floor(i/6)*65,active=r.id===right?.id
        return <g key={r.id} data-background-right={r.id} transform={'translate('+x+' '+y+')'}>
          <g className="cover-pictogram" style={{'--card-delay':(380+i*55)+'ms'} as CSSProperties}>
            <circle r="27" fill={active?ink:light} opacity={active?1:.9}/>
            <CollectionIcon symbol={r.motif} ink={active?light:ink} scale={1.13}/>
          </g>
        </g>
      })}
    </g>
    <g className="cover-actions">
      {rows.map((row,i)=>{
        const top=427+i*rowHeight
        return <g key={row.id} className="cover-action" data-card-action={row.id} style={{'--card-delay':(690+i*145)+'ms'} as CSSProperties}>
          <g transform={'translate(92 '+(top+35)+')'} data-symbol={row.symbol}>
            <circle r="29" fill={bg}/><CollectionIcon symbol={row.symbol} ink={ink} scale={1.48} className="collection-draw"/>
          </g>
          <CardText lines={row.fit.lines} x={64} y={top+78+row.fit.size*.78} size={row.fit.size} step={row.fit.size*1.12} weight={650} family={BODY_FONT} ink={ink}/>
        </g>
      })}
    </g>
    {named?<g className="cover-name" data-card-name="true">
      <rect x="32" y="1021" width="1016" height="155" fill={ink}/>
      <CardText lines={nameFit.lines} x={540} y={1098-(nameFit.lines.length-1)*nameFit.size*1.04/2+nameFit.size*.34} size={nameFit.size} step={nameFit.size*1.04} weight={700} family={DISPLAY_FONT} ink={light} anchor="middle"/>
    </g>:<g className="cover-name"><CardText lines={['Diferentes historias. Los mismos derechos.']} x={64} y={1159} size={36} weight={700} family={DISPLAY_FONT} ink={ink}/></g>}
    <g className="collection-footer">
      <CardText lines={['Día Internacional de los Derechos Humanos']} x={64} y={1213} size={25} weight={650} family={BODY_FONT} ink={ink}/>
      <CardText lines={[HASHTAG]} x={1016} y={1213} size={29} weight={800} family={DISPLAY_FONT} ink={ink} anchor="end"/>
      <CollectionBrands logos={logos}/>
    </g>
  </svg>
}
