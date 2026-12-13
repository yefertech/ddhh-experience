import {motion as M} from 'motion/react'
import {asset,motifs,type Stop} from './content'
export function Glyph({id,size=24}:{id:number;size?:number}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={motifs[id]}/></svg>}
export function Voice({size=24}:{size?:number}){return <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 8H40Q44 8 44 12V30Q44 34 40 34H23L10 42V34H8Q4 34 4 30V12Q4 8 8 8Z"/><path d="M24 27L16 20Q12 15 18 13Q22 12 24 16Q26 12 30 13Q36 15 32 20Z" fill="currentColor" stroke="none"/></svg>}
const lines:Record<string,string[]>={
 bienvenida:['M38 220Q-5 70 155 62','M445 72Q595 85 570 245','M55 440Q200 535 360 486'],
 emociones:['M43 250Q120 85 245 105T555 210','M40 305Q135 195 220 280T555 285','M60 365Q185 450 320 395T550 390'],
 escucha:['M95 115Q20 225 95 335','M135 148Q85 225 135 300','M505 115Q580 225 505 335','M465 148Q515 225 465 300'],
 autocuidado:['M55 320C155 160 230 455 330 270S500 150 555 245','M55 365C155 205 230 500 330 315S500 195 555 290'],
 redes:['M80 130L175 65L300 115L455 65L535 180L510 410L300 495L100 410Z','M80 130L300 495M175 65L510 410M455 65L100 410'],
 ayuda:['M35 320Q135 210 245 320T565 300','M75 405Q200 345 315 415T525 385'],
 proteccion:['M300 38L530 128V280Q520 430 300 515Q80 430 70 280V128Z'],
 postal:['M70 205Q42 65 190 62Q270 62 300 145Q330 62 410 62Q558 65 530 205Q500 345 300 510Q100 345 70 205Z']
}
export function Artwork({stop,animate}:{stop:Stop;animate:boolean}){
 const detail=[0,1,0,2,3,4,5,1][['bienvenida','emociones','escucha','autocuidado','redes','ayuda','proteccion','postal'].indexOf(stop.id)]
 return <div className="mind-art"><svg className="mind-scenery" viewBox="0 0 600 560" fill="none" aria-hidden="true">
 <ellipse cx="300" cy="282" rx="237" ry="218" fill="var(--mind-accent)" opacity=".09"/>
 <path d="M28 460Q145 360 290 460T572 435V525H28Z" fill="var(--mind-blue)" opacity=".23"/>
 {lines[stop.id].map((d,i)=><M.path key={d} d={d} stroke="var(--mind-accent)" strokeWidth={i%2?2:3} strokeLinecap="round" initial={animate?{pathLength:0,opacity:0}:false} animate={{pathLength:1,opacity:.48}} transition={{duration:animate?.85:0,delay:animate?i*.14:0,ease:'easeOut'}}/>)}
 {[[75,165],[520,100],[83,390],[520,420]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}><M.g initial={animate?{scale:.4,opacity:0}:false} animate={{scale:1,opacity:1}} transition={{duration:animate?.45:0,delay:animate?.25+i*.12:0}} style={{transformOrigin:'center',transformBox:'fill-box'}}><circle r={i===1?34:17} fill="var(--mind-bg)" stroke="var(--mind-accent)" strokeWidth="1.5"/>{i===1?<path transform="translate(-17 -17) scale(1.4)" d={motifs[detail]} stroke="var(--mind-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>:<circle r="5" fill="var(--mind-accent)" opacity=".55"/>}</M.g></g>)}
 </svg><img className="mind-character" src={asset(stop.art)} alt={'Don Cívico · '+stop.place} decoding="async" width="800" height="1000"/></div>}
