// Una única línea temporal compartida por el generador y Howler.
// Cada fragmento termina en silencio; hay 80 ms de separación adicional.
const lengths={welcome:2800,intro:4300,universality:4300,territory:13500,choose:420,add:520,remove:380,celebrate:2100}
let offset=0
export const sprites=Object.fromEntries(Object.entries(lengths).map(([key,length])=>{
  const start=offset
  offset+=length+80
  return [key,[start,length]]
}))
export const totalMs=offset
