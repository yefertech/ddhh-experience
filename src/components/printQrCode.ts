import qrcode from '../vendor/qrcode.mjs'
import { DDHH_PATH } from '../portal/catalog'

function secureUrl(value:string):string|null {
  try {
    const url=new URL(value.trim())
    if(url.protocol!=='https:'||url.username||url.password||!url.hostname.includes('.')||/^(?:\d+\.){3}\d+$/.test(url.hostname)||/\.(?:localhost|local|internal|test|invalid)$/.test(url.hostname))return null
    url.hash='';url.search=''
    return url.href
  } catch { return null }
}
export function configuredPrintUrl():string|null {
  const configured=secureUrl(import.meta.env.VITE_PUBLIC_SITE_URL??'')??secureUrl(import.meta.env.VITE_DEPLOYED_URL??'')
  if(configured)return new URL(DDHH_PATH,configured).href
  // Nunca imprimir una dirección local, de preview de Netlify ni de red privada.
  if(import.meta.env.DEV||window.location.hostname.includes('--')||/^\d+\.\d+\.\d+\.\d+$/.test(window.location.hostname))return null
  return secureUrl(new URL(DDHH_PATH,window.location.origin).href)
}
export const validatePrintUrl=secureUrl
export function qrArtwork(url:string){
  const code=qrcode(0,'Q')
  code.addData(url,'Byte');code.make()
  const modules=code.getModuleCount()
  const cell=Math.floor(260/(modules+8))
  if(cell<2)throw new Error('La URL es demasiado extensa para un QR de impresión.')
  const size=(modules+8)*cell
  let path=''
  for(let y=0;y<modules;y++){
    for(let x=0;x<modules;){
      if(!code.isDark(y,x)){x++;continue}
      const start=x
      while(x<modules&&code.isDark(y,x))x++
      const w=(x-start)*cell
      path+='M'+((start+4)*cell)+' '+((y+4)*cell)+'h'+w+'v'+cell+'h-'+w+'z'
    }
  }
  return {modules,cell,size,path}
}
