export const path='/campanas/bienestar-animal/'
export const publicUrl='https://ddhh-experience.netlify.app'+path
export const asset=(id:string)=>import.meta.env.BASE_URL+'assets/bienestar-animal/'+id+'.webp'
export const logos=['alcaldia','escuela'].map(id=>import.meta.env.BASE_URL+'assets/identidad/'+id+'.webp')
export type Stop={id:string;place:string;title:string;accent:string;body:string;tips:string[];art:string;bg:string;ink:string;color:string}
export const stops:Stop[]=[
 {id:'bienvenida',place:'Un hogar compartido',title:'Ellos también',accent:'son familia.',body:'El cariño se demuestra con cuidado. Acompaña a Don Cívico y descubre cómo proteger a quienes comparten nuestra vida.',tips:[],art:'bienvenida',bg:'#F2E5D1',ink:'#49372D',color:'#984B35'},
 {id:'tenencia',place:'Tenencia responsable',title:'Su bienestar',accent:'depende de nosotros.',body:'Tener un animal es asumir una responsabilidad de todos los días.',tips:['Pasea con correa y recoge sus residuos.','Identifícalo y dedica tiempo a jugar con él.'],art:'tenencia-responsable',bg:'#DCE5D4',ink:'#304438',color:'#526B49'},
 {id:'alimentacion',place:'Alimentación',title:'Cada día,',accent:'cada cuidado.',body:'El alimento adecuado y el agua limpia son necesidades básicas, no premios.',tips:['Mantén agua fresca disponible.','Ofrece alimento apropiado para su especie y edad.'],art:'alimentacion-y-cuidado',bg:'#F2E5D1',ink:'#49372D',color:'#984B35'},
 {id:'refugio',place:'Un lugar seguro',title:'Un hogar',accent:'también es protección.',body:'Los animales necesitan descanso, compañía y protección del clima.',tips:['Ofrece un espacio limpio, seco y protegido.','Evita mantenerlos amarrados o aislados.'],art:'refugio',bg:'#E8CDBE',ink:'#49352C',color:'#914832'},
 {id:'salud',place:'Salud y prevención',title:'Cuidar su salud',accent:'es cuidar su vida.',body:'La atención veterinaria oportuna ayuda a prevenir enfermedades y sufrimiento.',tips:['Consulta al veterinario sobre vacunas y desparasitación.','Infórmate sobre la esterilización responsable.'],art:'bienvenida',bg:'#DCE5D4',ink:'#304438',color:'#526B49'},
 {id:'adopcion',place:'Adopción responsable',title:'Una nueva oportunidad,',accent:'una vida compartida.',body:'Adoptar es un compromiso para toda la vida. Un animal no es un juguete ni un regalo pasajero.',tips:['Considera el tiempo, espacio y recursos necesarios.','Acude a iniciativas de adopción responsable.'],art:'bienestar-corazon',bg:'#F2E5D1',ink:'#49372D',color:'#984B35'},
 {id:'proteccion',place:'Respeto y protección',title:'El respeto',accent:'también deja huella.',body:'Los animales sienten y merecen un trato digno.',tips:['Nunca abandones ni maltrates a un animal.','Ante maltrato, informa a las autoridades competentes.'],art:'cuidado-y-compania',bg:'#E8CDBE',ink:'#49352C',color:'#914832'},
 {id:'postal',place:'Mi huella',title:'Mi compromiso',accent:'deja huella.',body:'Elige de uno a tres compromisos y crea una postal para inspirar a otras personas.',tips:[],art:'bienestar-corazon',bg:'#354C3E',ink:'#FFF4E3',color:'#EFC5A6'}
]
export const actions=['Dar agua y alimento adecuados.','Pasear y recoger los residuos.','Cuidar su salud y descanso.','Promover la adopción responsable.','Protegerlos del abandono y maltrato.','Tratar a los animales con respeto.']
export const motifs=['M3 13H21L19 20H5ZM12 3C9 7 7 9 9 11Q12 14 15 11C17 9 15 7 12 3Z','M4 19L15 8M14 9L18 4Q20 2 22 5Q23 8 20 10L17 12M4 19Q1 21 3 22Q6 23 8 20','M12 3V21M3 12H21M5 5H19V19H5Z','M3 11L12 3L21 11M5 10V21H19V10M10 21V15H14V21','M12 3L21 7V13Q21 19 12 22Q3 19 3 13V7ZM8 12L11 15L16 9','M12 21L4 13Q0 6 6 4Q10 3 12 8Q14 3 18 4Q24 6 20 13Z']
export const styles=['Huellas','Refugio','Jardín','Manifiesto','Bitácora','Abrazo','Mosaico','Sello','Encuentro','Raíces'] as const
export const publicStops=stops
export function readLocal<T>(key:string,fallback:T):T{try{const v=localStorage.getItem('narrux:animal:'+key);return v===null?fallback:JSON.parse(v) as T}catch{return fallback}}
export function saveLocal(key:string,value:unknown){try{localStorage.setItem('narrux:animal:'+key,JSON.stringify(value))}catch{/* Sin almacenamiento, la experiencia sigue disponible. */}}
