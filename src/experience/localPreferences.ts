// Preferencias locales de cada campaña. Si storage está bloqueado, el recorrido
// sigue funcionando en memoria. Solo se consulta sessionStorage para migrar datos antiguos.
export function readLocal(key:string):string|null{
 try{
  const value=localStorage.getItem(key)
  if(value!==null)return value
  const legacy=sessionStorage.getItem(key)
  if(legacy!==null){try{localStorage.setItem(key,legacy);sessionStorage.removeItem(key)}catch{/* Se mantiene el dato anterior. */}}
  return legacy
 }catch{return null}
}
export function writeLocal(key:string,value:string|null){
 try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value)}catch{/* Estado en memoria. */}
 // Evita que un dato anterior reaparezca después de borrar una elección.
 try{sessionStorage.removeItem(key)}catch{/* No disponible. */}
}
export function readJSON(key:string):unknown{
 try{return JSON.parse(readLocal(key)??'null')}catch{return null}
}
export function writeJSON(key:string,value:unknown){writeLocal(key,JSON.stringify(value))}
