export const display="'Space Grotesk Variable', sans-serif",body="'Manrope Variable', sans-serif"
const cache=new Map<string,Promise<HTMLImageElement>>()
export function image(src:string){let p=cache.get(src);if(!p){p=new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>{cache.delete(src);reject(Error('No se pudo cargar '+src))};i.src=src});cache.set(src,p)}return p}
export function fit(c:CanvasRenderingContext2D,i:HTMLImageElement,x:number,y:number,w:number,h:number){const s=Math.min(w/i.naturalWidth,h/i.naturalHeight);c.drawImage(i,x+(w-i.naturalWidth*s)/2,y+(h-i.naturalHeight*s)/2,i.naturalWidth*s,i.naturalHeight*s)}
export function text(c:CanvasRenderingContext2D,value:string,x:number,y:number,size:number,color:string,width:number,align:CanvasTextAlign='center',family=body){c.fillStyle=color;c.font='750 '+size+'px '+family;c.textAlign=align;c.textBaseline='middle';c.fillText(value,x,y,width)}
export function rect(c:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,color:string,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
export function star(c:CanvasRenderingContext2D,x:number,y:number,r:number,color:string){c.fillStyle=color;c.beginPath();for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,rr=i%2?r*.24:r;const xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr;if(i===0)c.moveTo(xx,yy);else c.lineTo(xx,yy)}c.closePath();c.fill()}
// Cada composición tiene zonas propias, no un panel común recoloreado.
// El texto se ajusta en tamaño y líneas, sin cortar compromisos ni nombres.
// x siempre representa el borde izquierdo de la caja, incluso si se centra.
// Se miden anchura y altura reales, y se conserva el texto completo.
export function block(c:CanvasRenderingContext2D,value:string,x:number,y:number,w:number,h:number,size:number,color:string,align:CanvasTextAlign='left',family=body,weight=700){
 const pad=3, availableW=w-2*pad, availableH=h-2*pad
 let rows:string[]=[],lineHeight=0,fontSize=size
 for(let s=size;s>=8;s--){
  c.font=weight+' '+s+'px '+family
  rows=[];let line=''
  for(const word of value.trim().split(/\s+/)){
   const candidate=line?line+' '+word:word
   if(c.measureText(candidate).width>availableW&&line){rows.push(line);line=word}else line=candidate
   if(c.measureText(line).width>availableW){let chunk='';for(const ch of Array.from(line)){if(chunk&&c.measureText(chunk+ch).width>availableW){rows.push(chunk);chunk=ch}else chunk+=ch}line=chunk}
  }
  if(line)rows.push(line)
  lineHeight=s*1.23;fontSize=s
  if(rows.length*lineHeight<=availableH)break
 }
 c.save()
 c.font=weight+' '+fontSize+'px '+family
 c.fillStyle=color;c.textAlign=align;c.textBaseline='alphabetic'
 const anchor=align==='center'?x+w/2:align==='right'||align==='end'?x+w-pad:x+pad
 const total=rows.length*lineHeight
 // Centrado vertical; los límites consideran los glifos, no solo el avance.
 const top=y+Math.max(pad,(h-total)/2)
 rows.forEach((row,i)=>{
  const m=c.measureText(row),asc=m.actualBoundingBoxAscent||fontSize*.8,desc=m.actualBoundingBoxDescent||fontSize*.2
  const baseline=top+i*lineHeight+(lineHeight+asc-desc)/2
  const left=anchor-m.actualBoundingBoxLeft,right=anchor+m.actualBoundingBoxRight
  // Auditoría reproducible para cada composición y datos extremos.
  if(left<x-1||right>x+w+1||baseline-asc<y-1||baseline+desc>y+h+1)c.canvas.dataset.textOverflow='true'
  c.fillText(row,anchor,baseline,availableW)
 })
 c.restore()
}
