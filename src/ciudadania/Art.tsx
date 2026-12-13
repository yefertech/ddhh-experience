import { asset, motifs, type Stop } from './content'
import { Scenery } from './Scenery'
import { Town } from './Town'
import { InteractionHint } from './InteractionHint'
export function Symbol({id,size=24}:{id:number;size?:number}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={motifs[id]}/></svg>}
export function Art({stop,variant}:{stop:Stop;variant?:string}){
 const id=stop.id
 if(id==='transformacion')return <div className="ciu-picture ciu-landscape"><Town/></div>
 if(id==='postal')return <div className="ciu-picture ciu-landscape"><img className="ciu-town-photo" src={asset('municipio')} alt="Paisaje de Gachetá ilustrado"/></div>
 return <div className={'ciu-picture ciu-art-'+id}>
 <Scenery key={id+":"+(variant??stop.art)} id={id} mode={variant} color={stop.color}/>
 <img key={variant??stop.art} className="ciu-character" src={asset(variant??stop.art)} alt="Don Cívico acompaña la escena" width="720" height="900" decoding="async"/>
 </div>
}
export function Opening({onClose}:{onClose:()=>void}){return <button className="ciu-opening" type="button" onClick={onClose} aria-label="Omitir apertura"><div className="ciu-opening-inner" onAnimationEnd={e=>{if(e.target===e.currentTarget&&e.animationName==='ciu-unveil')onClose()}}><figure className="ciu-opening-land"><Town opening/></figure><div><span>Un nuevo día en Gachetá</span><strong>Todo comienza<br/>con una acción.</strong><InteractionHint>Toca para continuar</InteractionHint></div></div></button>}
