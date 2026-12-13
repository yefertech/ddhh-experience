import type {CSSProperties} from 'react'
import {asset,motifs,type Stop} from './content'
export function Glyph({id,size=24}:{id:number;size?:number}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={motifs[id]}/></svg>}
export function Paw({size=24}:{size?:number}){return <svg width={size} height={size} viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path d="M24 22C17 22 8 33 10 39Q13 46 24 40Q35 46 38 39C40 33 31 22 24 22Z"/>{[[10,17,-28],[20,10,-8],[30,10,8],[40,17,28]].map(([x,y,r])=><ellipse key={x} cx={x} cy={y} rx="4.8" ry="7" transform={'rotate('+r+' '+x+' '+y+')'}/>)}</svg>}
export function Artwork({stop}:{stop:Stop}){
 const i=['bienvenida','tenencia','alimentacion','refugio','salud','adopcion','proteccion','postal'].indexOf(stop.id)
 const detail=[5,1,0,3,2,5,4,5][i]
 return <div className="animal-art"><svg className="animal-scenery" viewBox="0 0 600 560" fill="none" aria-hidden="true">
 <path className="animal-halo" d="M80 308Q30 123 208 67Q391 4 492 155Q603 320 486 467Q345 545 170 480Q77 447 80 308Z" fill="var(--animal-accent)" opacity=".13"/>
 <path className="animal-trace" pathLength="1" d="M61 420C-1 312 71 80 252 42S568 141 548 334Q534 459 426 503" stroke="var(--animal-accent)" strokeWidth="2.5" strokeLinecap="round" opacity=".55"/>
 <path className="animal-hill" d="M28 490Q144 412 289 475T572 461V518H28Z" fill="var(--animal-sage)" opacity=".32"/>
 <path className="animal-trace" pathLength="1" d="M29 518Q155 493 302 518T570 512" stroke="var(--animal-accent)" strokeWidth="2" opacity=".45"/>
 {[0,1,2,3].map((n)=><g key={n} transform={'translate('+[84,507,126,464][n]+' '+[180,92,420,413][n]+') rotate('+[-24,17,-13,30][n]+')'}><g className="animal-mark" style={{'--delay':(300+n*125)+'ms'} as CSSProperties} fill="var(--animal-accent)" opacity=".5"><path d="M0 0Q-19 12-10 19Q0 13 10 19Q19 12 0 0Z"/>{[-12,-4,4,12].map((x,j)=><ellipse key={x} cx={x} cy={j===0||j===3?-3:-10} rx="3.5" ry="5"/>)}</g></g>)}
 {stop.id==='tenencia'?<path className="animal-trace" pathLength="1" d="M55 510C150 390 450 555 560 425" stroke="var(--animal-accent)" strokeWidth="4" strokeLinecap="round"/>:stop.id==='refugio'?<path className="animal-trace" pathLength="1" d="M100 235L300 75L500 235M128 215V430H472V215" stroke="var(--animal-accent)" strokeWidth="3" opacity=".45"/>:stop.id==='salud'?<path className="animal-trace" pathLength="1" d="M32 300H130L160 258L190 350L222 300H385L410 250L440 335L470 300H568" stroke="var(--animal-accent)" strokeWidth="3" opacity=".6"/>:null}
 <g transform="translate(516 385)"><g className="animal-mark" style={{'--delay':'720ms'} as CSSProperties}><circle r="31" fill="var(--animal-bg)" stroke="var(--animal-accent)" strokeWidth="1.5"/><g transform="translate(-16 -16) scale(1.33)" stroke="var(--animal-accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={motifs[detail]}/></g></g></g>
 </svg><img className="animal-character" src={asset(stop.art)} alt="Don Cívico comparte el cuidado de los animales" decoding="async"/></div>}
