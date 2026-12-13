export const path='/campanas/gacheta-empieza-por-ti/'
export const publicUrl='https://ddhh-experience.netlify.app'+path
export const asset=(id:string)=>import.meta.env.BASE_URL+'assets/ciudadania/'+id+'.webp'
export const logos=['alcaldia','escuela'].map(id=>import.meta.env.BASE_URL+'assets/identidad/'+id+'.webp')
export type Stop={id:string;place:string;title:string;accent:string;body:string;tips:string[];art:string;bg:string;ink:string;color:string}
export const stops:Stop[]=[
 {id:'amanecer',place:'Amanecer',title:'Gachetá',accent:'empieza por ti.',body:'Un día, muchas maneras de cuidar el lugar que compartimos. Acompaña a Don Cívico y descubre cómo las pequeñas acciones construyen comunidad.',tips:[],art:'bienvenida',bg:'#344630',ink:'#fff4dc',color:'#f3c87c'},
 {id:'saludo',place:'El saludo',title:'Un buenos días',accent:'cambia el día.',body:'Reconocer a quienes nos rodean fortalece la confianza. La cultura ciudadana comienza en cada encuentro.',tips:['Saludar y tratar con respeto.','Escuchar sin excluir a nadie.'],art:'convivencia',bg:'#f1e6ce',ink:'#413829',color:'#945036'},
 {id:'parque',place:'Nuestro parque',title:'Lo que es de todos',accent:'se cuida entre todos.',body:'El parque, las bancas y los espacios de encuentro hacen parte de nuestra vida en comunidad.',tips:['Cuidar el mobiliario y las zonas verdes.','Depositar los residuos en su lugar.'],art:'parque',bg:'#e3ead0',ink:'#32432b',color:'#6d783e'},
 {id:'calles',place:'Nuestras calles',title:'Una calle limpia,',accent:'un camino seguro.',body:'Separar los residuos y respetar a quienes se desplazan ayuda a construir un municipio más amable.',tips:['No arrojar residuos en vías ni quebradas.','Respetar los pasos peatonales y las señales.'],art:'limpieza',bg:'#f5e5cc',ink:'#48362a',color:'#a64c32'},
 {id:'vecinos',place:'Nuestros vecinos',title:'No tenemos que pensar igual',accent:'para vivir juntos.',body:'Las diferencias se resuelven con diálogo, respeto y acuerdos. La tranquilidad de una persona también importa a toda la comunidad.',tips:['Escuchar antes de responder.','Respetar el descanso y buscar acuerdos.'],art:'convivencia',bg:'#ead7cd',ink:'#49382e',color:'#914a3b'},
 {id:'naturaleza',place:'Nuestra naturaleza',title:'Lo que cuidamos',accent:'permanece.',body:'Las montañas, el agua y los árboles son parte de nuestro hogar. Protegerlos es una tarea de cada día.',tips:['Ahorrar agua y proteger las fuentes hídricas.','No dañar plantas ni dejar residuos en la naturaleza.'],art:'naturaleza',bg:'#dce7cf',ink:'#30472d',color:'#526b37'},
 {id:'decisiones',place:'Pequeñas acciones',title:'Pequeños gestos,',accent:'grandes cambios.',body:'Descubre tres maneras de hacer de Gachetá un lugar más amable.',tips:[],art:'decisiones',bg:'#f1e5c9',ink:'#443829',color:'#995034'},
 {id:'transformacion',place:'La transformación',title:'Una acción inspira',accent:'muchas más.',body:'Mira cómo un gesto se convierte en un parque cuidado, una calle segura y una comunidad que dialoga. Este paisaje ilustra lo que podemos construir entre todos.',tips:[],art:'municipio',bg:'#dce5c9',ink:'#344630',color:'#8d4a32'},
 {id:'postal',place:'Mi Gachetá',title:'El lugar que soñamos,',accent:'lo construimos juntos.',body:'Lleva contigo una postal que refleje tus compromisos. Compártela e invita a más personas a recorrer Gachetá.',tips:[],art:'municipio',bg:'#344630',ink:'#fff4dc',color:'#f3c87c'}
]
export const everydayActions=[
 {place:'En el parque',art:'limpieza',icon:0,label:'Cuidar lo nuestro',gesture:'Depositar los residuos en su lugar y cuidar las zonas verdes.',impact:'Un parque limpio y agradable para encontrarnos.'},
 {place:'En la calle',art:'movilidad',icon:2,label:'Moverse con respeto',gesture:'Cruzar por sitios seguros y respetar las señales de tránsito.',impact:'Caminos más seguros para todas las personas.'},
 {place:'Entre vecinos',art:'convivencia',icon:3,label:'Escuchar y dialogar',gesture:'Escuchar con respeto y buscar acuerdos ante las diferencias.',impact:'Una comunidad que convive con tranquilidad.'}
] as const
export const actions=['Cuidar los espacios públicos.','Separar los residuos correctamente.','Respetar las normas de movilidad.','Promover el diálogo y el respeto.','Proteger el agua y la naturaleza.','Participar en acciones comunitarias.']
export const motifs=['M3 12L12 4L21 12M5 10V21H19V10M10 21V15H14V21','M7 4L11 4L8 9M11 4L15 10H20M20 10L18 14M20 10L16 8M15 20H7L3 13M3 13L7 13M3 13L5 9','M4 21L9 3M20 21L15 3M12 5V9M12 13V17M12 20V22','M3 4H21V15H12L6 21V15H3Z M7 9H17','M4 20Q2 3 21 3Q23 21 4 20ZM3 22L17 7','M3 12L8 7L12 10L16 7L21 12L12 21Z']
export const styles=['Postal','Cartografía','Herbario','Grabado','Bitácora','Horizonte','Mosaico','Sello','Amanecer','Raíces'] as const
export const publicStops=stops.filter(s=>s.id!=='decisiones'&&s.id!=='transformacion')
export function readLocal<T>(key:string,fallback:T):T{try{const value=localStorage.getItem('narrux:ciudadania:'+key);return value===null?fallback:JSON.parse(value) as T}catch{return fallback}}
export function saveLocal(key:string,value:unknown){try{localStorage.setItem('narrux:ciudadania:'+key,JSON.stringify(value))}catch{/* La experiencia sigue funcionando sin almacenamiento. */}}
