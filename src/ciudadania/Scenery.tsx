import type { CSSProperties, ReactNode } from 'react'
const at=(n:number)=>({'--beat':n+'ms'} as CSSProperties)
function Part({at:ms,children}:{at:number;children:ReactNode}){return <g className="ciu-piece" style={at(ms)}>{children}</g>}
function Trace({d,at:ms=0,width=2}:{d:string;at?:number;width?:number}){return <path className="ciu-ink-trace" style={at(ms)} pathLength="1" d={d} fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"/>}
function Leaf({x,y,angle=0,ms=0}:{x:number;y:number;angle?:number;ms?:number}){return <g transform={'translate('+x+' '+y+') rotate('+angle+')'}><Part at={ms}><path d="M0 0Q-39-25 0-69Q38-25 0 0Z" fill="currentColor" opacity=".65"/><path d="M0-5V-57" stroke="#f5e9ce" strokeWidth="1.6" strokeDasharray="3 5" fill="none"/></Part></g>}
function Sun({x,y}:{x:number;y:number}){return <g transform={'translate('+x+' '+y+')'}><Part at={120}><circle r="72" fill="#e9b861"/><circle r="60" fill="none" stroke="#fff0c0" strokeDasharray="3 7" strokeWidth="2"/></Part>{Array.from({length:9},(_,i)=><g key={i} transform={'rotate('+(-100+i*25)+')'}><Trace d="M0-84V-99" at={280+i*45} width={3}/></g>)}</g>}
function Bubble({x,y,heart=false,ms=0}:{x:number;y:number;heart?:boolean;ms?:number}){return <g transform={'translate('+x+' '+y+')'}><Part at={ms}><path d="M-50-28Q-50-40-37-40H37Q50-40 50-28V23Q50 35 37 35H0L-20 51V35H-37Q-50 35-50 23Z" fill="#f7ebd1" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>{heart?<path d="M0 19C-39-7-13-28 0-9C13-28 39-7 0 19Z" fill="currentColor"/>:<g fill="currentColor">{[-20,0,20].map(cx=><circle key={cx} cx={cx} r="4"/>)}</g>}</Part></g>}
// Escenografías de papel: cada lugar tiene una secuencia distinta.
// El personaje permanece intacto; los elementos se construyen alrededor de él.
export function Scenery({id,mode,color}:{id:string;mode?:string;color:string}){
 return <svg className="ciu-decoration ciu-scenery" viewBox="0 0 520 470" style={{color}} aria-hidden="true">
 <g className="ciu-stage-base"><path d="M73 377C10 295 35 111 155 63C274 15 451 59 479 177C511 291 449 410 298 429C184 448 111 428 73 377Z" fill="currentColor" opacity=".12"/><path d="M26 403Q140 337 260 399T494 376V455H26Z" fill="currentColor" opacity=".1"/></g>
 {id==='amanecer'?<>
  <Sun x={260} y={121}/><Part at={280}><path d="M16 359L129 190L250 345L376 180L506 351V428H16Z" fill="#839660" opacity=".8"/></Part><Part at={450}><path d="M16 386Q150 260 282 366T505 345V438H16Z" fill="#587448"/></Part>
  <Trace d="M24 435Q112 397 198 421T498 402" at={530} width={3}/>{[0,1,2].map(i=><g key={i} transform={'translate('+(60+i*35)+' '+(90+i*10)+')'}><Trace d="M0 6Q7-3 14 6Q21-3 28 6" at={650+i*80}/></g>)}
 </>:id==='saludo'?<>
  <Trace d="M39 333Q7 141 149 96Q260 57 373 96T483 333" at={150}/><Bubble x={83} y={129} ms={390}/><Bubble x={438} y={105} heart ms={680}/>
  <Trace d="M83 197Q56 228 73 267M437 173Q471 206 452 246" at={820} width={2.5}/><Part at={960}><path d="M36 294L42 307L56 312L42 317L36 330L30 317L16 312L30 307Z M478 270L483 281L495 286L483 291L478 302L473 291L461 286L473 281Z" fill="currentColor"/></Part>
 </>:id==='parque'||id==='decisiones'&&mode==='limpieza'?<>
  <Trace d="M26 405Q118 360 260 395T494 405" at={130} width={3}/>
  <g transform="translate(65 283)"><Part at={350}><path d="M-28-12H52V0H-28Z M-28-35H52V-22H-28Z" fill="#ac7954"/><path d="M-22 0V24M46 0V24M-22-35V-12M46-35V-12" stroke="#66533c" strokeWidth="6" strokeLinecap="round"/></Part></g>
  <g transform="translate(440 213)"><Trace d="M0 96V-10" at={260} width={7}/><Part at={520}><circle cy="-23" r="48" fill="#7c945b"/><circle cx="-29" cy="-9" r="26" fill="#99ad70"/><circle cx="26" cy="-8" r="27" fill="#698449"/></Part></g>
  <Leaf x={38} y={407} angle={-35} ms={650}/><Leaf x={475} y={409} angle={32} ms={800}/><Part at={1000}><path d="M433 353h35l-4 40h-27Z" fill="#7c945b"/><path d="M429 350h43M442 343h17" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></Part>
 </>:id==='calles'||id==='decisiones'&&mode==='movilidad'?<>
  <Trace d="M32 428L195 263H323L489 428" at={110} width={4}/><Trace d="M165 428L228 286M355 428L292 286" at={300}/>
  {[0,1,2,3,4].map(i=><Part key={i} at={480+i*80}><path d={'M'+(38+i*94)+' 414l45-22 10 9-45 22Z'} fill="currentColor" opacity=".55"/></Part>)}
  {mode==='residuos'?<>{['#fff','#426d40','#292929'].map((fill,i)=><g key={fill} transform={'translate('+(48+i*44)+' 149)'}><Part at={630+i*120}><path d="M-16-18H16L13 21H-13Z" fill={fill} stroke="#514937" strokeWidth="2"/><path d="M-20-21H20M-5-27H5" stroke="#514937" strokeWidth="3" strokeLinecap="round"/></Part></g>)}</>:mode==='movilidad'?<g transform="translate(439 132)"><Part at={500}><path d="M0 58V-30" stroke="currentColor" strokeWidth="5"/><rect x="-22" y="-54" width="44" height="76" rx="9" fill="#453c2f"/>{['#cb6d50','#e1b35b','#81a56c'].map((fill,i)=><circle key={fill} cy={-40+i*23} r="8" fill={fill}/>)}</Part></g>:<><Leaf x={65} y={193} angle={-35} ms={650}/><Part at={820}><path d="M438 104L458 97L471 117L451 124Z" fill="#f5e9ce" stroke="currentColor" strokeWidth="2"/></Part><Trace d="M480 137Q458 166 430 168" at={960}/></>}
 </>:id==='vecinos'||id==='decisiones'&&mode==='convivencia'?<>
  <Bubble x={86} y={118} ms={250}/><Bubble x={435} y={117} ms={430}/>
  <Trace d="M80 181Q125 238 260 202Q393 238 441 181" at={550} width={3}/>
  <g transform="translate(260 68)"><Part at={840}><circle r="29" fill="#e5bd83"/><path d="M0 12C-28-7-10-23 0-7C10-23 28-7 0 12Z" fill="currentColor"/></Part></g>
  <Trace d="M30 399Q132 361 260 407T490 399" at={960}/>
 </>:id==='naturaleza'?<>
  <Part at={100}><path d="M24 330L154 132L260 317L382 125L496 327V430H24Z" fill="#9eaf7d"/></Part><Part at={260}><path d="M24 371Q140 219 260 353T496 338V430H24Z" fill="#748d52"/></Part>
  <Trace d="M260 267Q353 318 250 352T361 439" at={450} width={9}/>
  <g transform="translate(449 135)"><Part at={560}><path d="M0-38Q-40 9-24 26Q0 52 24 26Q40 9 0-38Z" fill="#81aeb2"/><path d="M-14 12Q-17 26-3 29" stroke="#f8efd9" fill="none" strokeWidth="3" strokeLinecap="round"/></Part></g>
  {[[37,385,-38],[92,427,-13],[440,428,28],[485,383,41]].map(([x,y,a],i)=><Leaf key={i} x={x} y={y} angle={a} ms={650+i*115}/>)}
 </>:<>
  <Trace d="M54 312C8 190 136 83 260 74S502 178 467 329" at={120} width={3}/>
  {[[63,165],[453,154],[465,341]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}><Part at={360+i*220}><circle r="29" fill="#f7ebd1" stroke="currentColor" strokeWidth="2"/><path d={i===0?'M-13 10V-3L0-15L13-3V10H-13M-4 10V1H4V10':i===1?'M-15 10L-7-13M15 10L7-13M0-10V-4M0 1V7':'M-13-10H13V5H2L-5 12V5H-13Z'} stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/></Part></g>)}
 </>}
 </svg>
}
