import { CARD_WIDTH, CARD_HEIGHT, HASHTAG } from './ClosingArtwork'

function loadImage(url:string):Promise<HTMLImageElement>{
  return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('No se pudo cargar la imagen'));img.src=url})
}
// Incorporar el personaje como PNG interno evita referencias externas y
// problemas de SVG rasterizado en Safari. Nada se sube a un servidor.
export async function embedCharacter(path:string):Promise<string>{
  const img=await loadImage(import.meta.env.BASE_URL+path)
  const canvas=document.createElement('canvas')
  canvas.width=img.naturalWidth;canvas.height=img.naturalHeight
  const ctx=canvas.getContext('2d')
  if(!ctx)throw new Error('Canvas no disponible')
  ctx.drawImage(img,0,0)
  return canvas.toDataURL('image/png')
}
export async function cardFile(svg:SVGSVGElement):Promise<File>{
  const copy=svg.cloneNode(true) as SVGSVGElement
  copy.setAttribute('width',String(CARD_WIDTH));copy.setAttribute('height',String(CARD_HEIGHT))
  // La animación nunca se exporta; solo el estado final.
  copy.removeAttribute('class')
  const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml;charset=utf-8'}))
  try{
    const img=await loadImage(url)
    const canvas=document.createElement('canvas');canvas.width=CARD_WIDTH;canvas.height=CARD_HEIGHT
    const ctx=canvas.getContext('2d')
    if(!ctx)throw new Error('Canvas no disponible')
    ctx.drawImage(img,0,0,CARD_WIDTH,CARD_HEIGHT)
    const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('No se pudo exportar la tarjeta')),'image/png'))
    return new File([blob],'DDHH-Gacheta-2026.png',{type:'image/png'})
  }finally{URL.revokeObjectURL(url)}
}
export function downloadCard(file:File){
  const url=URL.createObjectURL(file)
  const link=document.createElement('a');link.href=url;link.download=file.name
  document.body.appendChild(link);link.click();link.remove()
  window.setTimeout(()=>URL.revokeObjectURL(url),30000)
}
export function publicExperienceUrl(){
  const url=new URL(import.meta.env.BASE_URL,window.location.origin)
  return url.href
}
export function shareMessage(right:string|undefined,actions:string[]){
  const commitment=actions.length&&right?' Elegí '+right.toLocaleLowerCase('es')+' y me comprometo a: '+actions.join(' '):''
  return 'Desde Gachetá conmemoramos el Día Internacional de los Derechos Humanos. Diferentes historias, los mismos derechos.'+commitment+' '+HASHTAG
}
