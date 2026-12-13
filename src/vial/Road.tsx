import { useId } from 'react'
import type { CSSProperties } from 'react'
export const signs=[{name:'PARE',message:'Detente por completo. Continúa solo cuando puedas hacerlo con seguridad.'},{name:'Cruce peatonal',message:'Reduce la velocidad y cede el paso a los peatones cuando corresponda.'},{name:'Semáforo',message:'Rojo: detente. Amarillo: no aceleres; detente si puedes hacerlo de forma segura. Verde: avanza únicamente si la intersección está libre.'}]
export function Sign({index,phase=0}:{index:number;phase?:number}){
 return <svg viewBox="0 0 100 100" aria-hidden="true">{index===0?<><path d="M31 7H69L93 31V69L69 93H31L7 69V31Z" fill="#b62d32" stroke="#fff" strokeWidth="4"/><text x="50" y="56" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">PARE</text></>:index===1?<><path d="M50 4L96 50L50 96L4 50Z" fill="#f5c542" stroke="#273842" strokeWidth="3"/><g stroke="#273842" strokeWidth="5" strokeLinecap="round" fill="none"><circle cx="53" cy="29" r="5" fill="#273842"/><path d="M50 39L43 56L32 72M43 56L60 73M49 40L64 52M48 42L35 49"/></g></>:<><rect x="30" y="4" width="40" height="91" rx="9" fill="#26343e"/>{['#dc5454','#f5c542','#50b881'].map((color,i)=><circle key={color} cx="50" cy={22+i*28} r="11" fill={phase===i?color:'#53606a'} stroke="#89969b" strokeWidth="1"/>)}</>}</svg>
}
export function Road({scene=0,opening=false}:{scene?:number;opening?:boolean}){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,'')
 const route='M-25 225C130 225 100 112 260 112S390 245 530 245S620 115 790 115'
 return <svg className="vial-road-art" viewBox="0 0 760 340" aria-hidden="true">
 <defs><pattern id={id} width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#fff" opacity=".13"/></pattern></defs>
 <path d="M0 155L120 42L240 135L385 25L570 145L680 57L760 137V340H0Z" fill="#8aa7a3" opacity=".24" className="vial-land"/>
 <path d="M0 188Q180 99 350 178T760 150V340H0Z" fill="#75918a" opacity=".18" className="vial-land"/>
 <path d="M0 0H760V340H0Z" fill={'url(#'+id+')'}/>
 <path d={route} fill="none" stroke="#d5e0e5" strokeWidth="102" strokeLinecap="round" pathLength="1" className="vial-road-trace"/>
 <path d={route} fill="none" stroke="#46525b" strokeWidth="86" strokeLinecap="round" pathLength="1" className="vial-road-trace vial-asphalt"/>
 <path d={route} fill="none" stroke="#f5c542" strokeWidth="3" strokeDasharray="16 15" className="vial-lanes"/>
 {[[70,70],[315,35],[575,65],[690,270]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}><g className="vial-build" style={{'--delay':(.45+i*.13)+'s'} as CSSProperties}><path d="M0 50V8H46V50Z" fill="#d9e2dc"/><path d="M-5 9L23-12L51 9Z" fill="#c9a15c"/><path d="M18 50V30H29V50M7 18H16V27H7ZM32 18H41V27H32Z" fill="#35596a"/></g></g>)}
 {[0,1,2,3,4].map(i=><rect key={i} className="vial-build" style={{'--delay':(.7+i*.07)+'s'} as CSSProperties} x={449+i*13} y={203} width="8" height="76" rx="1" fill="#f2ecda"/>)}
 <g className="vial-build" style={{'--delay':'1s'} as CSSProperties}><path d="M390 95V167" stroke="#64747c" strokeWidth="5"/><rect x="374" y="54" width="32" height="69" rx="6" fill="#293942"/><circle cx="390" cy="67" r="7" fill="#dd5754"/><circle cx="390" cy="88" r="7" fill="#58636c"/><circle cx="390" cy="109" r="7" fill="#58636c"/></g>
 {opening?<g className="vial-vehicle"><rect x="-23" y="-13" width="46" height="26" rx="8" fill="#f5c542"/><rect x="-7" y="-10" width="15" height="20" rx="4" fill="#244653"/><path d="M-18-13V13M18-13V13" stroke="#28343c" strokeWidth="3"/></g>:<g className="vial-build" style={{'--delay':'1.05s'} as CSSProperties} transform="translate(260 112)"><circle r="24" fill="#f5c542" stroke="#123f50" strokeWidth="4"/><text textAnchor="middle" y="7" fontSize="19" fontWeight="800" fill="#123f50">{String(scene+1).padStart(2,'0')}</text></g>}
 </svg>
}
