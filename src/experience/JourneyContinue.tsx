import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowDown } from 'lucide-react'

type Props = {
  delay:number
  activeMotion:boolean
  destination:string
  participation:boolean
  describedBy?:string
  onContinue:()=>void
}

// Un mismo botón conserva foco, acción y nombre accesible durante el cambio.
// El componente se monta por escena; el estado no se reinicia al editar un
// compromiso, cambiar un derecho educativo o volver a activar animaciones.
export function JourneyContinue({delay,activeMotion,destination,participation,describedBy,onContinue}:Props){
  const [expanded,setExpanded]=useState(!activeMotion)
  useEffect(()=>{
    if(!activeMotion)setExpanded(true)
  },[activeMotion])
  return <div className="journey-action-slot" data-participation={participation}>
    <button type="button" className="direction-control primary-action journey-continue"
      data-expanded={expanded||!activeMotion} data-step="next"
      style={{'--journey-delay':delay+'ms'} as CSSProperties}
      aria-label={'Continuar recorrido · '+destination} aria-describedby={describedBy}
      onClick={onContinue} onAnimationEnd={event=>{
        if(event.target===event.currentTarget&&event.animationName==='journey-expand')setExpanded(true)
      }}>
      <span className="direction-icon journey-icon"><ArrowDown size={23} strokeWidth={1.8} aria-hidden="true"/></span>
      <span className="journey-label" aria-hidden="true">Continuar recorrido</span>
    </button>
  </div>
}
