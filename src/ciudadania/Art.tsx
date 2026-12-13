import type { CSSProperties } from 'react'
import { asset, motifs, type Stop } from './content'
import { Scenery } from './Scenery'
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
 {[[105,195],[390,175],[475,230]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}><g className="ciu-build" style={{'--delay':(.38+i*.15)+'s'} as CSSProperties}><path d="M0 60V15H76V60Z" fill="#f5e9ce"/><path d="M-8 17L38-20L84 17Z" fill="#b15c3d"/><path d="M30 60V35H48V60" fill="#786145"/><path d="M9 26H23V40H9ZM54 26H68V40H54Z" fill="#91a6a0"/>{i===1&&<>{[-8,59].map(x=><g key={x} transform={'translate('+x+' 0)'}><path d="M0 60V-30H24V60Z" fill="#f5e9ce"/><path d="M-3-30L12-77L27-30Z" fill="#795343"/><path d="M12-78V-90M6-85H18" stroke="#f5e9ce" strokeWidth="2.5"/><path d="M8-8V-19Q12-25 16-19V-8Z" fill="#786145"/></g>)}<circle cx="38" cy="8" r="7" fill="#b15c3d"/></>}</g></g>)}
 {[[40,260],[170,278],[328,239],[550,170],[510,315]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}><g className="ciu-build" style={{'--delay':(.7+i*.11)+'s'} as CSSProperties}><path d="M0 0V36" stroke="#765b3d" strokeWidth="7"/><ellipse cy="-5" rx="20" ry="32" fill={i%2?'#93a763':'#3f633e'}/></g></g>)}
 {!opening&&<>{active[0]&&<g className="ciu-build"><path d="M68 305H116M73 292H111M77 305V318M109 305V318" stroke="#f2d6a4" strokeWidth="7" strokeLinecap="round"/><path d="M123 294H142V321H123Z" fill="#f1ead5"/></g>}{active[1]&&<g className="ciu-build" stroke="#fff5df" strokeWidth="5">{[0,1,2,3].map(i=><path key={i} d={'M'+(217+i*10)+' '+(302-i*8)+'l17 15'}/>)}</g>}{active[2]&&<g className="ciu-build"><circle cx="451" cy="278" r="20" fill="#e9b861"/><path d="M451 286L439 274Q439 263 451 272Q463 263 463 274Z" fill="#a45138"/></g>}</>}
 </svg>
}
export function Art({stop,answers,quizArt}:{stop:Stop;answers:number[];quizArt?:string}){
 const id=stop.id
 if(id==='transformacion')return <div className="ciu-picture ciu-landscape"><Town answers={answers}/><div className="ciu-land-photo"><img src={asset('municipio')} alt="Interpretación artesanal del municipio"/></div></div>
 if(id==='postal')return <div className="ciu-picture ciu-landscape"><Town answers={answers}/><img className="ciu-town-photo" src={asset('municipio')} alt="Paisaje de Gachetá ilustrado"/></div>
 return <div className={'ciu-picture ciu-art-'+id}>
 <Scenery key={id+":"+(quizArt??stop.art)} id={id} mode={quizArt} color={stop.color}/>
 <img key={quizArt??stop.art} className="ciu-character" src={asset(quizArt??stop.art)} alt="Don Cívico acompaña la escena" width="720" height="900" decoding="async"/>
 </div>
}
export function Opening({onClose}:{onClose:()=>void}){return <button className="ciu-opening" type="button" onClick={onClose} aria-label="Omitir apertura"><div className="ciu-opening-inner" onAnimationEnd={e=>{if(e.target===e.currentTarget&&e.animationName==='ciu-unveil')onClose()}}><figure className="ciu-opening-land"><Town opening/><img src={asset("municipio")} alt="" className="ciu-opening-plaza"/><svg viewBox="0 0 600 380" className="ciu-opening-stitches" aria-hidden="true"><path pathLength="1" d="M18 340Q130 375 300 365T582 340" fill="none" stroke="#f5d9a2" strokeWidth="2.5" strokeLinecap="round"/></svg></figure><div><span>Un nuevo día en Gachetá</span><strong>Todo comienza<br/>con una acción.</strong><small>Toca para continuar</small></div></div></button>}
