export const path='/campanas/seguridad-vial/'
export const publicUrl='https://ddhh-experience.netlify.app'+path
export const asset=(id:string)=>import.meta.env.BASE_URL+'assets/seguridad-vial/'+id+'.webp'
export const logos=['alcaldia','escuela'].map(id=>import.meta.env.BASE_URL+'assets/identidad/'+id+'.webp')
export type Stop={id:string;place:string;title:string;accent:string;body:string;tips:string[];art:string;bg:string;ink:string;color:string}
const dark={bg:'#123f50',ink:'#fff4dd',color:'#f5c542'},light={bg:'#e5e9e6',ink:'#203e4b',color:'#785a12'},yellow={bg:'#f5cf65',ink:'#233d48',color:'#185363'}
export const stops:Stop[]=[
 {id:'inicio',place:'Punto de partida',title:'El camino',accent:'también es de todos.',body:'A pie, en bicicleta, en moto o al volante: cada decisión protege una vida.',tips:['Recorre Gachetá con Don Cívico.'],art:'bienvenida',...dark},
 {id:'peatones',place:'A pie',title:'Antes de cruzar,',accent:'mira y escucha.',body:'Busca un lugar seguro para cruzar. Comprueba que los vehículos se hayan detenido y evita las distracciones.',tips:['Usar andenes y pasos peatonales.','Acompañar a quienes necesitan apoyo.'],art:'peatones',...light},
 {id:'ciclistas',place:'En bicicleta',title:'Pedalear es libertad.',accent:'Cuidarnos, responsabilidad.',body:'Hazte visible, mantén el control y respeta las señales. Comparte la vía sin poner a otros en riesgo.',tips:['Usar casco bien ajustado y luces.','Indicar los giros con anticipación.'],art:'ciclistas',...dark},
 {id:'motociclistas',place:'En motocicleta',title:'Tu mejor destino',accent:'es llegar bien.',body:'La protección comienza antes de arrancar. Conduce a una velocidad adecuada y conserva una distancia segura.',tips:['Abrochar el casco certificado.','Usar protección y evitar maniobras peligrosas.'],art:'motociclistas',...yellow},
 {id:'conductores',place:'Al volante',title:'Una mirada a la vía',accent:'puede salvar una vida.',body:'Conduce con atención, sin alcohol ni distractores. Reduce la velocidad donde haya peatones y ciclistas.',tips:['Usar el cinturón en todos los asientos.','Mantener distancia y respetar los límites.'],art:'conductores',...light},
 {id:'proteccion',place:'Antes de salir',title:'Prepararse también',accent:'es cuidar.',body:'Revisa las condiciones del vehículo y usa los elementos de protección apropiados para cada viaje.',tips:['Comprobar frenos, luces y llantas.','Planear el recorrido y hacerse visible.'],art:'proteccion',...dark},
 {id:'senalizacion',place:'Señales de vida',title:'La vía nos habla.',accent:'Aprende a escucharla.',body:'Reconoce el significado de las señales. Selecciona una para conocer su mensaje.',tips:['PARE: detención completa.','Semáforo: atender la fase activa.'],art:'senalizacion',...light},
 {id:'decisiones',place:'En la intersección',title:'Tú decides',accent:'cómo llegar.',body:'Resuelve cuatro situaciones cotidianas. No es una prueba de conducción: es una oportunidad de aprender.',tips:[],art:'decisiones',...yellow},
 {id:'destino',place:'Llegamos juntos',title:'No importa cómo viajes.',accent:'Importa llegar bien.',body:'Cada gesto de respeto hace más seguro el camino. Elige tus compromisos y lleva este mensaje contigo.',tips:[],art:'municipio',...dark}
]
export const questions=[
 {place:'Cruce peatonal',prompt:'El semáforo peatonal permite cruzar. ¿Qué haces?',options:['Cruzo sin mirar.','Compruebo que sea seguro y cruzo con atención.','Corro entre los vehículos.'],correct:1,feedback:'Aunque tengas prioridad, verifica que los vehículos se detengan.'},
 {place:'Bicicleta',prompt:'Vas a salir en bicicleta al anochecer.',options:['Reviso luces, casco y visibilidad.','Salgo sin luces.','Uso el celular mientras pedaleo.'],correct:0,feedback:'Las luces, el casco y la atención reducen el riesgo.'},
 {place:'Motocicleta',prompt:'El trayecto es corto. ¿Cómo te proteges?',options:['Dejo el casco sin abrochar.','Solo uso casco si veo un control.','Abrocho el casco y uso protección.'],correct:2,feedback:'La protección es necesaria incluso en trayectos cortos.'},
 {place:'Conducción',prompt:'Recibes un mensaje mientras conduces.',options:['Lo leo rápidamente.','Espero a estar estacionado en un lugar seguro.','Lo respondo al pasar un cruce.'],correct:1,feedback:'Mantén la atención en la vía y detente en un lugar seguro antes de usar el teléfono.'}
]
export const actions=['Respetar las señales de tránsito.','Proteger a peatones y ciclistas.','Usar casco y cinturón correctamente.','Conducir sin distractores ni alcohol.','Respetar los límites de velocidad.','Compartir la vía con respeto.']
export const motifs=['M4 8H20M4 16H20M8 3V21M16 3V21','M12 3a3 3 0 1 0 0 6a3 3 0 0 0 0-6M12 10L9 15L5 21M9 15L16 15L20 21','M3 14A9 9 0 0 1 21 14V18H13L10 14Z','M6 3H18V21H6Z M3 3L21 21','M3 17A9 9 0 0 1 21 17M12 17L17 10','M3 12L8 7L12 10L16 7L21 12L12 21Z']
export const styles=['Kilómetro','Intersección','Pasaporte','Señal','Ruta nocturna','Cebra','Horizonte vial','Retrovisor','Circuito','Destino'] as const
export const publicStops=stops.filter(s=>s.id!=='decisiones')
export function readLocal<T>(key:string,fallback:T):T{try{const value=localStorage.getItem('narrux:vial:'+key);return value===null?fallback:JSON.parse(value) as T}catch{return fallback}}
export function saveLocal(key:string,value:unknown){try{localStorage.setItem('narrux:vial:'+key,JSON.stringify(value))}catch{/* almacenamiento opcional */}}
