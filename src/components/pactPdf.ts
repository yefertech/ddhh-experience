// PDF de una página carta horizontal. La imagen JPEG de alta resolución
// se incrusta directamente como XObject; no hay servidor ni dependencia nueva.
export async function pactPdf(png:File):Promise<File>{
  const url=URL.createObjectURL(png)
  try{
    const img=await new Promise<HTMLImageElement>((resolve,reject)=>{
      const image=new Image()
      image.onload=()=>resolve(image);image.onerror=()=>reject(new Error('No se pudo abrir la imagen'))
      image.src=url
    })
    const canvas=document.createElement('canvas')
    canvas.width=img.naturalWidth;canvas.height=img.naturalHeight
    const ctx=canvas.getContext('2d')
    if(!ctx)throw new Error('Canvas no disponible')
    ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0)
    const jpeg=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('No se pudo preparar el PDF')),'image/jpeg',.97))
    const imageBytes=await jpeg.arrayBuffer()
    const content='q\n792 0 0 612 0 0 cm\n/Im0 Do\nQ\n'
    const parts:BlobPart[]=[]
    const offsets:number[]=[0]
    let position=0
    const encoder=new TextEncoder()
    function append(value:string|ArrayBuffer){
      const bytes=typeof value==='string'?encoder.encode(value):value
      parts.push(bytes);position+=bytes.byteLength
    }
    function object(id:number,value:string){
      offsets[id]=position;append(id+' 0 obj\n'+value+'\nendobj\n')
    }
    append('%PDF-1.4\n%DDHH Gacheta\n')
    object(1,'<< /Type /Catalog /Pages 2 0 R >>')
    object(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
    object(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 792 612] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>')
    offsets[4]=position
    append('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+canvas.width+' /Height '+canvas.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+imageBytes.byteLength+' >>\nstream\n')
    append(imageBytes);append('\nendstream\nendobj\n')
    object(5,'<< /Length '+encoder.encode(content).byteLength+' >>\nstream\n'+content+'endstream')
    const xref=position
    append('xref\n0 6\n0000000000 65535 f \n')
    for(let i=1;i<=5;i++)append(String(offsets[i]).padStart(10,'0')+' 00000 n \n')
    append('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n')
    return new File(parts,'DDHH-Gacheta-2026-Pacto-carta.pdf',{type:'application/pdf'})
  }finally{URL.revokeObjectURL(url)}
}
