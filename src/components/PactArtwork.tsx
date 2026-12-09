import { forwardRef } from 'react'
import { DISPLAY_FONT, BODY_FONT } from '../scenes/ClosingArtwork'
import { rights } from '../content/rights'
import { motifs } from '../scenes/ParticipationArtwork'
import { qrArtwork } from './printQrCode'

export const PACT_WIDTH=3300, PACT_HEIGHT=2550
const INK='#153e33', GOLD='#f4d36e', PAPER='#fffdf7'
export type PactArt={image:string;logos:[string,string]}
type Props={art:PactArt;url:string;code:ReturnType<typeof qrArtwork>}
function T({x,y,size,children,weight=700,ink=INK,anchor='start',display=false}:{x:number;y:number;size:number;children:string;weight?:number;ink?:string;anchor?:'middle'|'start'|'end';display?:boolean}){
  return <text data-card-text="true" x={x} y={y} fontSize={size} fontWeight={weight} fontFamily={display?DISPLAY_FONT:BODY_FONT} fill={ink} textAnchor={anchor}>{children}</text>
}
export const PactArtwork=forwardRef<SVGSVGElement,Props>(function PactArtwork({art,url,code},ref){
  const qrScale=Math.min(1,112/code.size)
  const shortUrl=url.replace(/^https:\/\//,'').replace(/\/$/,'')
  // Todo el contenido queda dentro de un margen de 0,32 pulgadas.
  // El SVG es independiente de los estilos de interfaz y de la escena activa.
  return <svg ref={ref} className="pact-sheet" xmlns="http://www.w3.org/2000/svg" width="1100" height="850" viewBox="0 0 1100 850" role="img" aria-label="Pacto por los derechos humanos, afiche horizontal con cuatro renglones para escribir, nombre, firma y código QR">
    <rect width="1100" height="850" fill="#fff"/>
    <rect x="32" y="32" width="1036" height="786" rx="22" fill={INK}/>
    <g fill="none" stroke="#d6e4d0" strokeWidth="1.3" opacity=".16">
      <path d="M32 201C210 70 450 265 670 152S940 80 1068 185"/>
      <path d="M32 215C210 84 450 279 670 166S940 94 1068 199"/>
      <path d="M32 230C210 99 450 294 670 181S940 109 1068 214"/>
      {rights.map((right,i)=><g key={right.id} transform={'translate('+(55+i*99)+' 790) scale(.72)'}><circle r="21" strokeDasharray="2 4"/><path d={motifs[right.motif]??motifs.star} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></g>)}
    </g>
    <g className="pact-art-family">
      <circle cx="184" cy="143" r="86" fill={GOLD}/>
      <g fill="none" stroke={GOLD} opacity=".55">
        <ellipse cx="184" cy="143" rx="117" ry="73" transform="rotate(-22 184 143)"/>
        <ellipse cx="184" cy="143" rx="120" ry="72" transform="rotate(22 184 143)" strokeDasharray="3 6"/>
      </g>
      <path d="M279 62l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill={GOLD}/>
      <image data-pact-family="bienvenida" href={art.image} x="62" y="25" width="244" height="244" preserveAspectRatio="xMidYMid meet"/>
    </g>
    <g className="pact-art-heading">
      <rect x="320" y="55" width="340" height="32" rx="16" fill={GOLD}/>
      <T x={490} y={77} size={15} weight={800} anchor="middle">PACTO POR LOS DERECHOS HUMANOS</T>
      <rect x="728" y="49" width="304" height="57" rx="12" fill="#fff"/>
      <image href={art.logos[0]} x="742" y="58" width="132" height="39" preserveAspectRatio="xMidYMid meet"/>
      <path d="M881 59v37" stroke="#dce3df"/>
      <image href={art.logos[1]} x="889" y="58" width="130" height="39" preserveAspectRatio="xMidYMid meet"/>
      <T x={320} y={141} size={45} display ink={PAPER}>¿A qué te comprometes hoy?</T>
      <T x={320} y={176} size={19} weight={750} ink={GOLD}>Diferentes historias. Los mismos derechos.</T>
      <T x={320} y={201} size={15} weight={650} ink="#d6e4d0">Día Internacional de los Derechos Humanos · Gachetá, 10 de diciembre de 2026</T>
    </g>
    <g className="pact-art-paper">
      <rect x="63" y="234" width="974" height="386" rx="20" fill={PAPER} stroke="#d8cfb7" strokeWidth="2"/>
      <rect x="74" y="245" width="952" height="364" rx="13" fill="none" stroke="#d6ddcd" strokeDasharray="3 5"/>
      <T x={91} y={284} size={24} weight={800} display>Hoy me comprometo a:</T>
      <g stroke="#aab8a9" strokeWidth="1.4" strokeLinecap="round">
        {[351,429,507,585].map((y,i)=><path key={y} data-pact-writing-line={i+1} d={'M94 '+y+'H1006'}/>)}
      </g>
    </g>
    <g className="pact-art-footer">
      <rect x="63" y="638" width="621" height="126" rx="16" fill={PAPER}/>
      <path d="M88 717H447M474 717H658" stroke={INK} strokeWidth="1.3" opacity=".68"/>
      <T x={88} y={741} size={15} weight={750}>Nombre / familia / entidad / comité</T>
      <T x={474} y={741} size={15} weight={750}>Firma</T>
      <rect x="698" y="638" width="339" height="126" rx="16" fill="#204d40" stroke={GOLD} strokeWidth="1.5"/>
      <g data-pact-qr={url} transform={'translate(710 '+(701-code.size*qrScale/2)+') scale('+qrScale+')'} shapeRendering="crispEdges">
        <rect width={code.size} height={code.size} fill="#fff"/>
        <path d={code.path} fill="#111"/>
      </g>
      <T x={833} y={666} size={17} weight={800} ink={GOLD}>¡Comparte tu compromiso!</T>
      <T x={833} y={688} size={14} weight={650} ink={PAPER}>Escanea y crea tu</T>
      <T x={833} y={707} size={14} weight={650} ink={PAPER}>tarjeta digital.</T>
      <T x={833} y={728} size={Math.min(12,200/(Math.max(shortUrl.length,1)*.58))} weight={700} ink="#d6e4d0">{shortUrl}</T>
      <T x={833} y={748} size={13} weight={800} ink={GOLD}>#DDHHGacheta</T>
    </g>
    <rect x="63" y="781" width="324.67" height="7" rx="2" fill="#43875a"/>
    <rect x="387.67" y="781" width="324.66" height="7" fill="#cb514e"/>
    <rect x="712.33" y="781" width="324.67" height="7" rx="2" fill="#477db8"/>
  </svg>
})
