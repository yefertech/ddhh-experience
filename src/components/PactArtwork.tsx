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
// Campo ambiental de Bienvenida, adaptado a una pieza estática imprimible.
// Los colores proceden de AmbientField.css y los símbolos de ParticipationArtwork.
const motifPositions=[[48,323],[48,416],[48,509],[48,602],[1052,323],[1052,416],[1052,509],[1052,602],[687,83],[727,227],[1028,77]]
const spark='M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z'
function contour(index:number){
  const radius=85+index*10.5
  return Array.from({length:97},(_,i)=>{
    const angle=i/96*Math.PI*2
    const wave=1+.075*Math.sin(angle*3+index*.11)+.045*Math.cos(angle*5-index*.16)
    return (i?'L':'M')+(900+Math.cos(angle)*radius*wave).toFixed(1)+' '+(144+Math.sin(angle)*radius*wave*.84).toFixed(1)
  }).join(' ')+'Z'
}
const contours=Array.from({length:8},(_,i)=>contour(i))
export const PactArtwork=forwardRef<SVGSVGElement,Props>(function PactArtwork({art,url,code},ref){
  const qrScale=108/code.size
  const shortUrl=url.replace(/^https:\/\//,'').replace(/\/$/,'')
  return <svg ref={ref} className="pact-sheet" data-pact-design="ambient-editorial" xmlns="http://www.w3.org/2000/svg" width="1100" height="850" viewBox="0 0 1100 850" role="img" aria-label="Pacto por los derechos humanos, afiche horizontal con cuatro renglones para escribir, nombre, firma y código QR">
    <defs>
      <clipPath id="pact-field-clip"><rect x="32" y="32" width="1036" height="786" rx="22"/></clipPath>
      <linearGradient id="pact-field" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#102f28"/><stop offset=".55" stopColor={INK}/><stop offset="1" stopColor="#244b40"/></linearGradient>
      <radialGradient id="pact-blob-sage"><stop stopColor="#518c65" stopOpacity=".6"/><stop offset=".7" stopColor="#518c65" stopOpacity=".24"/><stop offset="1" stopColor="#518c65" stopOpacity="0"/></radialGradient>
      <radialGradient id="pact-blob-teal"><stop stopColor="#236d72" stopOpacity=".75"/><stop offset="1" stopColor="#236d72" stopOpacity="0"/></radialGradient>
      <radialGradient id="pact-blob-gold"><stop stopColor="#aa9950" stopOpacity=".48"/><stop offset="1" stopColor="#aa9950" stopOpacity="0"/></radialGradient>
      <radialGradient id="pact-blob-mint"><stop stopColor="#397e70" stopOpacity=".58"/><stop offset="1" stopColor="#397e70" stopOpacity="0"/></radialGradient>
      <pattern id="pact-dots" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#20483c" opacity=".25"/></pattern>
      <clipPath id="pact-disc-clip"><circle cx="900" cy="144" r="99"/></clipPath>
    </defs>
    <rect width="1100" height="850" fill="#fff"/>
    <rect x="32" y="32" width="1036" height="786" rx="22" fill="url(#pact-field)"/>
    <g clipPath="url(#pact-field-clip)" aria-hidden="true">
      <g className="pact-art-blobs">
        <path data-pact-blob="sage" d="M-180 -126C105 -202 412 -58 487 128S286 426 22 382S-235 132 -180 -126Z" fill="url(#pact-blob-sage)"/>
        <path data-pact-blob="teal" d="M727 -141C969 -151 1251 -13 1275 251S1036 507 835 421S644 35 727 -141Z" fill="url(#pact-blob-teal)"/>
        <path data-pact-blob="mint" d="M-192 578C-29 412 272 456 383 665S266 1021 -6 1016S-299 722 -192 578Z" fill="url(#pact-blob-mint)"/>
        <path data-pact-blob="gold" d="M720 528C972 448 1184 529 1246 767S1078 1034 816 986S543 676 720 528Z" fill="url(#pact-blob-gold)"/>
      </g>
      <g className="pact-art-contours" fill="none" stroke="#d6e4d0" strokeWidth="1.1">
        {contours.map((path,i)=><path key={path} d={path} opacity={i%3===0?.42:.19}/>)}
        {Array.from({length:5},(_,i)=><path key={i} d={'M-25 '+(735+i*14)+'Q145 '+(680+i*14)+' 285 '+(754+i*14)+'T588 '+(744+i*14)+'T1120 '+(757+i*14)} opacity=".16"/>)}
      </g>
      <g className="pact-art-motifs" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {rights.map((right,i)=><g key={right.id} data-pact-motif={right.id} transform={'translate('+motifPositions[i][0]+' '+motifPositions[i][1]+') scale(.67)'} stroke={i%3===0?GOLD:'#d6e4d0'} opacity={i<8?.62:.75}>
          <circle r="21" strokeWidth=".9" strokeDasharray="2 4"/><path d={motifs[right.motif]??motifs.star} strokeWidth="1.8"/>
        </g>)}
      </g>
      <g fill={GOLD} opacity=".85"><path d={spark} transform="translate(744 59) scale(.55)"/><path d={spark} transform="translate(1030 208) scale(.65)"/><path d={spark} transform="translate(426 782) scale(.43)"/></g>
    </g>
    <g className="pact-art-heading">
      <T x={76} y={73} size={14} weight={800} ink="#d6e4d0">GACHETÁ · 10 DE DICIEMBRE DE 2026</T>
      <T x={76} y={98} size={16} weight={700} ink={GOLD}>Pacto por los derechos humanos</T>
      <T x={72} y={158} size={62} display ink="#f6f0dd">Tu compromiso</T>
      <T x={72} y={216} size={62} display ink={GOLD}>cuenta.</T>
      <T x={76} y={246} size={19} weight={750} ink="#f6f0dd">Diferentes historias. Los mismos derechos.</T>
      <T x={76} y={268} size={13} weight={650} ink="#d6e4d0">Día Internacional de los Derechos Humanos</T>
    </g>
    <g className="pact-art-family">
      <circle cx="900" cy="144" r="99" fill="#f7d66b"/>
      <g clipPath="url(#pact-disc-clip)">
        <rect x="801" y="45" width="198" height="198" fill="url(#pact-dots)"/>
        <path d="M798 170Q857 130 908 174T1002 160V247H798Z" fill="#ec9e70"/>
        <path d="M798 195Q855 160 909 196T1002 182V247H798Z" fill="#e9b64f"/>
        <path d="M798 222Q855 187 910 224T1002 210V247H798Z" fill="#1f5b46"/>
        <g fill="none" stroke="#f9e6a9" opacity=".55">{[0,1,2,3].map(i=><path key={i} d={'M798 '+(222+i*6)+'Q855 '+(187+i*6)+' 910 '+(224+i*6)+'T1002 '+(210+i*6)}/>)}</g>
      </g>
      <circle cx="900" cy="144" r="106" fill="none" stroke={GOLD} strokeDasharray="2 6" opacity=".8"/>
      <image data-pact-family="bienvenida" href={art.image} x="749" y="-3" width="302" height="302" preserveAspectRatio="xMidYMid meet"/>
      <path d={spark} transform="translate(1001 55) scale(1.12)" fill="#f6f0dd"/>
      <circle cx="1001" cy="55" r="2.5" fill={INK}/>
      <path d={spark} transform="translate(777 218) scale(.66)" fill={GOLD}/>
    </g>
    <g className="pact-art-paper">
      <rect x="68" y="291" width="968" height="395" rx="26" fill="#0d2c25" opacity=".42"/>
      <rect data-pact-paper="true" x="64" y="282" width="972" height="396" rx="24" fill={PAPER}/>
      <path d="M88 282H1012Q1036 282 1036 306V331Q946 319 846 329T626 324T400 327T164 327T64 333V306Q64 282 88 282Z" fill="#f2e8cc"/>
      <circle cx="105" cy="310" r="17" fill="#dce6cc"/>
      <path d={motifs.heart} transform="translate(105 309) scale(.65)" stroke="#2e6654" strokeWidth="2.4" fill="none" strokeLinejoin="round"/>
      <T x={133} y={316} size={23} display>¿A qué te comprometes hoy?</T>
      <T x={1007} y={314} size={14} weight={750} anchor="end" ink="#456c58">Hoy me comprometo a:</T>
      <g stroke="#a0b0a2" strokeWidth="1.2" strokeLinecap="round">
        {[372,436,500,564].map((y,i)=><path key={y} data-pact-writing-line={i+1} d={'M94 '+y+'H1006'}/>)}
      </g>
      <g fill="none" stroke="#c6d2bc"><path d="M94 593H1006" strokeDasharray="2 5"/></g>
      <g data-pact-signature="true">
        <path d="M94 634H638M681 634H1006" stroke={INK} strokeWidth="1.2" opacity=".64"/>
        <T x={94} y={655} size={13} weight={750}>Nombre / familia / entidad / comité</T>
        <T x={681} y={655} size={13} weight={750}>Firma</T>
      </g>
    </g>
    <g className="pact-art-footer">
      <rect x="64" y="711" width="345" height="76" rx="17" fill="#f6f0dd"/>
      <image href={art.logos[0]} x="79" y="721" width="150" height="55" preserveAspectRatio="xMidYMid meet"/>
      <path d="M236 724V774" stroke="#c6d2bc"/>
      <image href={art.logos[1]} x="244" y="721" width="150" height="55" preserveAspectRatio="xMidYMid meet"/>
      <T x={452} y={718} size={20} weight={800} display ink={GOLD}>Los derechos también nos conectan.</T>
      <T x={452} y={742} size={15} weight={650} ink="#f6f0dd">Escanea y crea tu tarjeta digital.</T>
      <T x={452} y={762} size={Math.min(12,438/(Math.max(shortUrl.length,1)*.62))} weight={650} ink="#d6e4d0">{shortUrl}</T>
      <T x={452} y={786} size={14} weight={800} ink={GOLD}>#DDHHGacheta</T>
      <g fill="none" stroke={GOLD} strokeWidth="1.7" strokeLinecap="round"><path d="M915 715V701H929M1023 701H1037V715M915 785V799H929M1023 799H1037V785"/></g>
      <g data-pact-qr={url} transform={'translate(922 696) scale('+qrScale+')'} shapeRendering="crispEdges">
        <rect width={code.size} height={code.size} fill="#fff"/>
        <path d={code.path} fill="#111"/>
      </g>
    </g>
  </svg>
})
