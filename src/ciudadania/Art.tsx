import type { CSSProperties } from 'react'
import { asset, motifs, type Stop } from './content'
export function Symbol({id,size=24}:{id:number;size?:number}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={motifs[id]}/></svg>}
export function Town({answers=[],opening=false}:{answers?:number[];opening?:boolean}){
 const active=[answers[0]===1,answers[1]===0,answers[2]===2]
 return <svg className="ciu-town" viewBox="0 0 600 380" role="img" aria-label="Paisaje ilustrado de Gachetá con montañas, viviendas, parque y caminos">
 <circle className="ciu-sun" cx="448" cy="100" r="57" fill="#e9b861"/>
 <path className="ciu-hill" d="M0 225L130 70L245 210L371 64L600 229V380H0Z" fill="#a1b28a"/>
 <path className="ciu-hill" style={{'--delay':'.17s'} as CSSProperties} d="M0 258Q140 143 290 247T600 231V380H0Z" fill="#74884f"/>
 <path className="ciu-hill" style={{'--delay':'.28s'} as CSSProperties} d="M0 318Q150 235 300 295T600 286V380H0Z" fill="#4f6840"/>
 <path d="M38 365Q230 321 250 270T560 226" fill="none" stroke="#e9d2a3" strokeWidth="25" strokeLinecap="round" className="ciu-route" pathLength="1"/>
 <path d="M38 365Q230 321 250 270T560 226" fill="none" stroke="#9b7954" strokeWidth="2" strokeDasharray="6 10"/>
 {[[105,195],[390,175],[475,230]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}><g className="ciu-build" style={{'--delay':(.38+i*.15)+'s'} as CSSProperties}><path d="M0 60V15H76V60Z" fill="#f5e9ce"/><path d="M-8 17L38-20L84 17Z" fill="#b15c3d"/><path d="M30 60V35H48V60" fill="#786145"/><path d="M9 26H23V40H9ZM54 26H68V40H54Z" fill="#91a6a0"/>{i===1&&<><path d="M58 15V-47H83V60H58Z" fill="#f5e9ce"/><path d="M53-47L70-70L88-47Z" fill="#b15c3d"/><path d="M70-73V-88M64-83H76" stroke="#f5e9ce" strokeWidth="3"/></>}</g></g>)}
 {[[40,260],[170,278],[328,239],[550,170],[510,315]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}><g className="ciu-build" style={{'--delay':(.7+i*.11)+'s'} as CSSProperties}><path d="M0 0V36" stroke="#765b3d" strokeWidth="7"/><ellipse cy="-5" rx="20" ry="32" fill={i%2?'#93a763':'#3f633e'}/></g></g>)}
 {!opening&&<>{active[0]&&<g className="ciu-build"><path d="M68 305H116M73 292H111M77 305V318M109 305V318" stroke="#f2d6a4" strokeWidth="7" strokeLinecap="round"/><path d="M123 294H142V321H123Z" fill="#f1ead5"/></g>}{active[1]&&<g className="ciu-build" stroke="#fff5df" strokeWidth="5">{[0,1,2,3].map(i=><path key={i} d={'M'+(217+i*10)+' '+(302-i*8)+'l17 15'}/>)}</g>}{active[2]&&<g className="ciu-build"><circle cx="451" cy="278" r="20" fill="#e9b861"/><path d="M451 286L439 274Q439 263 451 272Q463 263 463 274Z" fill="#a45138"/></g>}</>}
 </svg>
}
export function Art({stop,answers,quizArt}:{stop:Stop;answers:number[];quizArt?:string}){
 const id=stop.id
 if(id==='transformacion')return <div className="ciu-picture ciu-landscape"><Town answers={answers}/><div className="ciu-land-photo"><img src={asset('municipio')} alt="Interpretación artesanal del municipio"/></div></div>
 if(id==='postal')return <div className="ciu-picture ciu-landscape"><Town answers={answers}/><img className="ciu-town-photo" src={asset('municipio')} alt="Paisaje de Gachetá ilustrado"/></div>
 return <div className={'ciu-picture ciu-art-'+id}>
 <svg viewBox="0 0 520 470" className="ciu-decoration" aria-hidden="true">
 <circle cx="260" cy="220" r="172" fill={stop.color} opacity=".18"/>
 <path d="M25 350Q125 240 260 330T495 280V470H25Z" fill={stop.color} opacity=".13"/>
 <path className="ciu-trace" pathLength="1" d="M30 405Q100 150 260 63T490 225Q510 370 360 414" fill="none" stroke={stop.color} strokeWidth="2" strokeDasharray="1"/>
 {id==='amanecer'?<g className="ciu-build"><circle cx="260" cy="118" r="83" fill="#e9b861"/><path d="M10 370L130 215L250 355L380 190L520 350V470H0Z" fill="#82965d"/></g>:id==='parque'?<g fill="none" stroke={stop.color} strokeWidth="5"><path className="ciu-trace" pathLength="1" d="M50 390H470M55 310H155M62 290H148M70 310V355M140 310V355M420 210V355"/><circle cx="420" cy="187" r="44" fill={stop.color} opacity=".2"/></g>:id==='calles'?<g className="ciu-build" stroke={stop.color} strokeWidth="3" fill="none"><path d="M15 425L205 270H315L505 425M190 425L241 280M330 425L280 280"/>{[0,1,2,3].map(i=><path key={i} d={'M'+(55+i*105)+' 395l44-22'} strokeWidth="9"/>)}</g>:id==='naturaleza'?<g fill={stop.color}>{[0,1,2,3].map(i=><path key={i} className="ciu-build" style={{'--delay':i*.14+'s'} as CSSProperties} d="M0 0Q-30-45 30-65Q45-15 0 0Z" transform={'translate('+(44+i*140)+' '+(390-i%2*45)+')'} opacity=".65"/>)}</g>:<g className="ciu-build" fill="none" stroke={stop.color} strokeWidth="3"><path d="M28 100H122V162H79L50 184V162H28ZM396 65H486V126H454L425 148V126H396Z"/><path d="M46 122H103M413 86H469" strokeLinecap="round"/></g>}
 {[[35,245],[475,240],[125,75],[400,382]].map(([x,y],i)=><g key={i} className="ciu-build" style={{'--delay':(.3+i*.16)+'s'} as CSSProperties}><path d="M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z" transform={'translate('+x+' '+y+')'} fill={stop.color}/></g>)}
 </svg>
 <img key={quizArt??stop.art} className="ciu-character" src={asset(quizArt??stop.art)} alt="Don Cívico acompaña la escena" width="720" height="900" decoding="async"/>
 </div>
}
export function Opening({onClose}:{onClose:()=>void}){return <button className="ciu-opening" type="button" onClick={onClose} aria-label="Omitir apertura"><div className="ciu-opening-inner" onAnimationEnd={e=>{if(e.target===e.currentTarget&&e.animationName==='ciu-unveil')onClose()}}><Town opening/><div><span>Un nuevo día en Gachetá</span><strong>Todo comienza<br/>con una acción.</strong><small>Toca para continuar</small></div></div></button>}
