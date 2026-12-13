import { useId } from 'react'
import type { CSSProperties, ReactNode } from 'react'

// Ilustración original: vista frontal desde la plaza Miguel de Ibarra.
// Referencias fotográficas documentadas en docs/gacheta-empieza-por-ti.md.
// Cada capa se monta por separado; no hay fotografía ni WebP superpuestos.
const delay=(ms:number)=>({'--town-delay':ms+'ms'} as CSSProperties)
function Layer({ms,kind='rise',children,name}:{ms:number;kind?:'rise'|'draw'|'unfold';children:ReactNode;name:string}){return <g className={'ciu-town-layer ciu-town-'+kind} data-town-layer={name} style={delay(ms)}>{children}</g>}
function Arch({x,y,w,h,fill='#65513d',trim='#ccad76',balcony=false}:{x:number;y:number;w:number;h:number;fill?:string;trim?:string;balcony?:boolean}){
 const d='M'+x+' '+(y+h)+'V'+(y+w/2)+'a'+(w/2)+' '+(w/2)+' 0 0 1 '+w+' 0V'+(y+h)+'Z'
 return <g><path d={d} fill={fill} stroke={trim} strokeWidth="3"/><path d={'M'+(x+w/2)+' '+(y+5)+'V'+(y+h)} stroke="#bf9c65" strokeWidth="1.4" opacity=".8"/>{balcony&&<g stroke="#f1e4bd" strokeWidth="1.8"><path d={'M'+(x-1)+' '+(y+h-8)+'h'+(w+2)}/>{[.16,.38,.62,.84].map(f=><path key={f} d={'M'+(x+w*f)+' '+(y+h-8)+'v8'}/>)}</g>}</g>
}
function Tower({x}:{x:number}){
 return <g transform={'translate('+x+' 0)'}>
 <path d="M0 316V133H88V316Z" fill="#f4e8c9" stroke="#b8996a" strokeWidth="1.5"/>
 <path d="M0 316V133H12V316Z M76 133H88V316H76Z" fill="#d7bd87"/>
 <path d="M0 145L14 130L24 143L44 120L64 143L74 130L88 145V153H0Z" fill="#bd9557"/>
 <path d="M-5 131L44 22L93 131L77 143L44 118L11 143Z" fill="#795045" stroke="#ad8055" strokeWidth="2"/>
 <path d="M44 22L27 124M44 22L61 124M10 113Q44 105 78 113M18 91Q44 85 70 91" stroke="#c49c72" strokeWidth="1.5" fill="none"/>
 <path d="M44 22V7M37 14H51" stroke="#e5bf73" strokeWidth="2.7" strokeLinecap="round"/><circle cx="44" cy="24" r="3.8" fill="#d8ac64"/>
 <path d="M13 147L44 119L75 147" stroke="#e4c58c" strokeWidth="4" fill="none" strokeLinejoin="round"/>
 <circle cx="44" cy="149" r="9.5" fill="#645347" stroke="#c6a36b" strokeWidth="2"/><path d="M44 143V149L49 151" stroke="#eee3c8" strokeWidth="1.5" fill="none"/>
 <Arch x={29} y={166} w={30} h={54} balcony/>
 <path d="M38 190Q44 174 50 190L52 193H36Z" fill="#c8a263"/><circle cx="44" cy="195" r="2" fill="#e0b66d"/>
 <Arch x={22} y={237} w={19} h={38} balcony/><Arch x={47} y={237} w={19} h={38} balcony/>
 <path d="M2 284H86M2 290H86" stroke="#b88c58" strokeWidth="2"/>
 <path d="M0 292H88V346H0Z" fill="#d4b983"/>
 <Arch x={28} y={303} w={32} h={43} trim="#b48d57"/>
 </g>
}
function Palm({x,y,s=1}:{x:number;y:number;s?:number}){
 return <g transform={'translate('+x+' '+y+') scale('+s+')'}>
 <path d="M0 0Q5-45-3-96" stroke="#8c6a43" strokeWidth="8" fill="none" strokeLinecap="round"/>
 <path d="M0-12L5-14M0-25L5-27M1-39L5-41M0-53L4-55M-1-68L3-70" stroke="#ba9464" strokeWidth="2"/>
 <g fill="#456b3b" stroke="#789052" strokeWidth=".9" strokeLinejoin="round">
 {['M-3-94Q-43-128-61-93Q-31-114-3-94Z','M-3-94Q-53-104-65-66Q-31-91-3-94Z','M-3-94Q-45-87-43-47Q-19-82-3-94Z','M-3-94Q5-144 36-126Q8-118-3-94Z','M-3-94Q39-128 60-88Q31-112-3-94Z','M-3-94Q52-103 63-60Q34-86-3-94Z','M-3-94Q32-84 30-49Q13-78-3-94Z'].map(d=><path key={d} d={d}/>)}</g><circle cx="-3" cy="-93" r="5" fill="#8c7e42"/>
 </g>
}
function Tree(){
 const leaves=[[75,92,43],[119,74,44],[162,88,47],[198,116,37],[54,131,39],[96,132,50],[140,125,42],[180,155,41],[88,176,37],[130,164,48],[48,175,28],[207,171,25],[119,206,29]]
 return <g><path d="M105 354Q118 259 103 193L69 133M112 255Q150 179 182 131M111 218L144 103M108 205L91 99M112 273L52 194" stroke="#765039" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none"/><path d="M108 346Q121 269 110 222" stroke="#b58b60" strokeWidth="4" fill="none" strokeLinecap="round"/>
 {leaves.map(([x,y,r],i)=><g key={i}><circle cx={x} cy={y} r={r} fill={['#486b40','#62834a','#78934e','#8fa45d'][i%4]}/><path d={'M'+(x-r*.65)+' '+(y+5)+'Q'+x+' '+(y-r*.8)+' '+(x+r*.68)+' '+(y-5)} stroke="#d5d59a" strokeWidth="1.5" strokeDasharray="3 5" opacity=".48" fill="none"/></g>)}
 </g>
}
function Figure({x,y,s=1,seated=false}:{x:number;y:number;s?:number;seated?:boolean}){
 return <g transform={'translate('+x+' '+y+') scale('+s+')'} fill="#a78858" stroke="#715c40" strokeWidth="1.2" strokeLinejoin="round"><circle cy="-37" r="7"/><path d={seated?'M-8-28Q3-34 9-26L17-6L9 5H-15L-12-9Z':'M-8-28Q3-34 9-26L14-4L10 16H-11L-14-4Z'}/><path d="M-7-23L-10-7L4-4M7-23L11-10L2-6" stroke="#715c40" fill="none" strokeWidth="2"/><path d="M-5-4L-3 9M3-5L6 11" fill="none"/><rect x="-14" y={seated?5:16} width="29" height="5" fill="#b9a17a"/></g>
}
export function Town({answers=[],opening=false}:{answers?:number[];opening?:boolean}){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,'')
 const active=[answers[0]===1,answers[1]===0,answers[2]===2]
 const sky=id+'sky',ground=id+'ground',clip=id+'plaza'
 return <svg className="ciu-town" viewBox="0 0 840 500" role="img" aria-label="Ilustración vectorial de la plaza de Gachetá: templo de dos torres, edificio de arcos, monumento, árbol, palmeras, escalinatas y montañas">
 <defs><linearGradient id={sky} x2="0" y2="1"><stop stopColor="#b5c29a"/><stop offset="1" stopColor="#f2d49c"/></linearGradient><linearGradient id={ground} x2="0" y2="1"><stop stopColor="#bca280"/><stop offset="1" stopColor="#e4cda7"/></linearGradient><clipPath id={clip}><path d="M12 400L828 400V459Q420 511 12 459Z"/></clipPath></defs>
 <Layer ms={0} name="sky"><path d="M18 303V155Q18 20 420 16Q822 20 822 155V303Z" fill={'url(#'+sky+')'} opacity=".62"/><circle cx="359" cy="87" r="55" fill="#f3cb77"/><circle cx="359" cy="87" r="64" fill="none" stroke="#ffe5a8" strokeDasharray="3 6" strokeWidth="2"/></Layer>
 <Layer ms={150} name="mountains"><path d="M12 265Q76 166 159 181Q211 91 295 137Q342 144 387 181Q457 95 532 142Q603 131 668 187Q741 159 828 245V352H12Z" fill="#7e9663"/><path d="M12 293Q119 193 219 236Q291 180 358 245Q452 171 544 226Q675 172 828 273V356H12Z" fill="#58784d"/><path d="M15 284Q104 204 201 257M231 228Q295 188 354 247M559 219Q653 188 730 231" stroke="#b7c298" strokeWidth="1.7" strokeDasharray="4 7" fill="none" opacity=".8"/><path d="M30 125Q43 114 56 125Q69 114 82 125M277 82Q290 69 303 82Q316 69 329 82" stroke="#4b6543" strokeWidth="2.5" strokeLinecap="round" fill="none"/></Layer>
 <Layer ms={350} name="facade"><path d="M124 342V247H437V342Z" fill="#efe4c5" stroke="#b69665" strokeWidth="1.6"/><path d="M114 246L146 232H435L447 247Z" fill="#a65b42"/><path d="M124 252H437M125 294H437M125 300H437" stroke="#b28a5a" strokeWidth="3"/>
 {[151,195,239,283,327,371].map((x,i)=><g key={x}><Arch x={x} y={258} w={30} h={35} balcony/><Arch x={x+2} y={310} w={25} h={32} fill={i%2?'#465e64':'#735e49'}/></g>)}
 <path d="M429 346V201L532 123L635 201V346Z" fill="#f4e8ca" stroke="#b18d59" strokeWidth="2"/>
 <path d="M417 204L532 116L647 204" fill="none" stroke="#a96147" strokeWidth="7" strokeLinejoin="round"/><path d="M437 203L532 133L627 203" fill="none" stroke="#d1ab6f" strokeWidth="4" strokeDasharray="3 5"/>
 <circle cx="532" cy="192" r="23" fill="#b1905f" stroke="#e4cb96" strokeWidth="5"/><circle cx="532" cy="192" r="17" fill="#655746" stroke="#f2e5c5" strokeWidth="1.5"/>
 {Array.from({length:8},(_,i)=><ellipse key={i} cx="532" cy="184" rx="4" ry="8" transform={'rotate('+(i*45)+' 532 192)'} fill="none" stroke="#e9d5a5" strokeWidth="1.5"/>)}<circle cx="532" cy="192" r="3.5" fill="#eddfbb"/>
 <path d="M438 250H626V346H438Z" fill="#d9bd85"/><path d="M438 250H626" stroke="#9b674a" strokeWidth="3"/>
 {[468,490,512,534,556,578].map(x=><Arch key={x} x={x} y={229} w={15} h={23} fill="#8d785d"/>)}
 <Arch x={499} y={269} w={66} h={77} trim="#af8a58" fill="#5d4936"/><path d="M492 346V303a40 40 0 0 1 80 0v43" stroke="#ebd1a0" strokeWidth="6" fill="none"/><path d="M532 282V346" stroke="#98724c" strokeWidth="2"/>
 <Figure x={532} y={108} s={.48}/>
 </Layer>
 <Layer ms={510} name="towers"><Tower x={394}/><Tower x={582}/></Layer>
 <Layer ms={620} name="right-houses"><path d="M674 345V275H801V345Z" fill="#e6d6b5" stroke="#a38359" strokeWidth="1.5"/><path d="M667 276L700 251H782L809 276Z" fill="#9f5940"/>{[687,722,757].map(x=><g key={x}><rect x={x} y="286" width="19" height="19" rx="1.5" fill="#607c7a" stroke="#d0b486" strokeWidth="3"/><path d={'M'+(x+9)+' 286v19'} stroke="#e8d9ba"/></g>)}<rect x="726" y="316" width="22" height="29" fill="#72533c"/></Layer>
 <Layer ms={730} name="terraces"><path d="M15 345H825V400H15Z" fill="#aa8763"/><path d="M15 345H825V353H15Z" fill="#e4c49a"/><path d="M15 369H825V400H15Z" fill="#8d6d52"/>
 <path d="M375 346H689L741 400H329Z" fill="#d0af87"/>{Array.from({length:7},(_,i)=><path key={i} d={'M'+(375-i*7)+' '+(351+i*7)+'H'+(689+i*8)} stroke="#98775b" strokeWidth="1.8"/>)}<path d="M375 346L329 400M689 346L741 400" stroke="#f0d5a8" strokeWidth="4"/>
 <path d="M24 378H318V397H24Z" fill="#745e47"/><text x="171" y="391" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1" fill="#e1c69a">DETRÁS DE NUESTRA LABRANZA</text>
 <path d="M12 400L828 400V459Q420 511 12 459Z" fill={'url(#'+ground+')'}/>
 <g clipPath={'url(#'+clip+')'} stroke="#f1dbb7" strokeWidth="1.3" opacity=".8">{[407,417,430,445,463,484].map(y=><path key={y} d={'M0 '+y+'H840'}/>)}{Array.from({length:19},(_,i)=><path key={i} d={'M'+(420+(i-9)*23)+' 400L'+(420+(i-9)*86)+' 500'}/>)}</g>
 </Layer>
 <Layer ms={865} name="tree"><Tree/></Layer>
 <Layer ms={980} name="palms">{[[258,351,.88],[412,352,.8],[615,351,.8],[735,351,.9]].map(([x,y,s])=><Palm key={x} x={x} y={y} s={s}/>)}</Layer>
 <Layer ms={1090} name="monument"><path d="M153 347Q175 327 203 337Q234 315 254 333Q285 321 308 347Z" fill="#b6a17e" stroke="#957c59"/><rect x="244" y="342" width="29" height="25" fill="#806448"/><rect x="240" y="339" width="37" height="6" fill="#c0a57b"/><Figure x={258} y={323} s={1.05}/><Figure x={194} y={338} s={.68} seated/><Figure x={221} y={335} s={.65} seated/><Figure x={299} y={339} s={.68} seated/></Layer>
 <Layer ms={1200} name="gardens">{[[38,353],[87,353],[145,351],[310,350],[694,351],[774,351]].map(([x,y],i)=><g key={x} transform={'translate('+x+' '+y+')'}><path d="M-25 11Q-37-17-11-18Q0-35 15-19Q35-23 34 11Z" fill={i%2?'#78934f':'#55774a'}/>{[-14,0,15].map((dx,j)=><circle key={dx} cx={dx} cy={-6-j%2*7} r="4" fill={j%2?'#e8bc62':'#c57a4d'}/>)}</g>)}</Layer>
 {!opening&&<Layer ms={1390} name="decisions">
 {active[0]&&<g data-town-action="park" transform="translate(78 415)"><path d="M-35 0H28M-32-15H25M-28 0V12M21 0V12" stroke="#825937" strokeWidth="6" strokeLinecap="round"/><path d="M38-15H55L53 12H40Z" fill="#607e4a" stroke="#efe1bc" strokeWidth="1.5"/></g>}
 {active[1]&&<g data-town-action="crossing" fill="#fff0d2" opacity=".9">{[0,1,2,3,4].map(i=><path key={i} d={'M'+(494+i*19)+' 433l17 0 11 23-19 0Z'}/>)}</g>}
 {active[2]&&<g data-town-action="dialogue" transform="translate(338 322)"><path d="M-28-11Q-28-22-17-22H17Q28-22 28-11V6Q28 17 17 17H1L-10 27V17H-17Q-28 17-28 6Z" fill="#f4d99a" stroke="#967047" strokeWidth="1.5"/><path d="M0 8C-19-4-7-15 0-5C7-15 19-4 0 8Z" fill="#a75e44"/></g>}
 </Layer>}
 <Layer ms={1320} name="stitches" kind="draw"><path pathLength="1" d="M23 461Q420 506 817 461" stroke="#f6e5bb" strokeWidth="2.5" strokeLinecap="round" fill="none" className="ciu-town-seam"/></Layer>
 </svg>
}
