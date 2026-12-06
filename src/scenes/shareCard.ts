import { CARD_WIDTH, CARD_HEIGHT, HASHTAG, DISPLAY_FONT, BODY_FONT } from './ClosingArtwork'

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
export async function loadCardFonts(){
  const sample='Día Internacional de los Derechos Humanos · Gachetá áéíóúñ ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789'
  const [display,body]=await Promise.all([document.fonts.load('700 96px '+DISPLAY_FONT,sample),document.fonts.load('650 45px '+BODY_FONT,sample)])
  if(!display.length||!body.length)throw new Error('No se cargaron las fuentes de la experiencia')
  await document.fonts.ready
}
export async function cardFile(svg:SVGSVGElement):Promise<File>{
  await loadCardFonts()
  const copy=svg.cloneNode(true) as SVGSVGElement
  copy.setAttribute('width',String(CARD_WIDTH));copy.setAttribute('height',String(CARD_HEIGHT))
  // La animación nunca se exporta; solo el estado final.
  copy.removeAttribute('class')
  const textNodes=Array.from(copy.querySelectorAll<SVGTextElement>('[data-card-text]'))
  textNodes.forEach(node=>node.remove())
  const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml;charset=utf-8'}))
  try{
    const img=await loadImage(url)
    const canvas=document.createElement('canvas');canvas.width=CARD_WIDTH;canvas.height=CARD_HEIGHT
    const ctx=canvas.getContext('2d')
    if(!ctx)throw new Error('Canvas no disponible')
    ctx.drawImage(img,0,0,CARD_WIDTH,CARD_HEIGHT)
    // El SVG como imagen no siempre puede resolver fuentes web. Canvas usa
    // las fuentes locales precargadas del documento y las coordenadas SVG.
    for(const node of textNodes){
      const text=node.textContent??''
      const family=node.getAttribute('font-family')??BODY_FONT
      const size=node.getAttribute('font-size')??'40'
      const weight=node.getAttribute('font-weight')??'650'
      const font=weight+' '+size+'px '+family
      await document.fonts.load(font,text)
      ctx.font=font
      ctx.fillStyle=node.getAttribute('fill')??'#164638'
      const anchor=node.getAttribute('text-anchor')
      ctx.textAlign=anchor==='middle'?'center':anchor==='end'?'right':'left'
      ctx.textBaseline='alphabetic'
      ctx.fillText(text.trimEnd(),Number(node.getAttribute('x')),Number(node.getAttribute('y')))
    }
    const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('No se pudo exportar la tarjeta')),'image/png'))
    return new File([blob],svg.getAttribute('data-card-style')==='collage'?'DDHH-Gacheta-2026-collage.png':svg.getAttribute('data-card-style')==='poster'?'DDHH-Gacheta-2026-poster.png':'DDHH-Gacheta-2026.png',{type:'image/png'})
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
