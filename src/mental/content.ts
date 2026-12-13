export const path='/campanas/salud-mental/'
export const publicUrl='https://ddhh-experience.netlify.app'+path
export const asset=(id:string)=>import.meta.env.BASE_URL+'assets/salud-mental/'+id+'.webp'
export const logos=['alcaldia','escuela'].map(id=>import.meta.env.BASE_URL+'assets/identidad/'+id+'.webp')
export type Stop={id:string;place:string;title:string;accent:string;body:string;tips:string[];art:string;bg:string;ink:string;color:string}
export const stops:Stop[]=[
 {id:'bienvenida',place:'Un espacio para ti',title:'Está bien',accent:'hablar.',body:'Lo que sientes importa. No tienes que cargar con todo en silencio.',tips:[],art:'bienvenida',bg:'#F6EBD8',ink:'#39334C',color:'#645080'},
 {id:'emociones',place:'Reconocer las emociones',title:'Todo lo que sientes',accent:'merece espacio.',body:'La alegría, la tristeza, el miedo y el enojo forman parte de la vida. No tienes que ocultarlos.',tips:['Ponle nombre a lo que sientes, sin juzgarte.','Date tiempo para entender lo que necesitas.'],art:'emociones',bg:'#E6DDF2',ink:'#39334C',color:'#645080'},
 {id:'escucha',place:'Escucha activa',title:'Escuchar',accent:'también es cuidar.',body:'A veces, estar presente es más importante que encontrar las palabras perfectas.',tips:['Escucha sin interrumpir ni minimizar.','Pregunta cómo puedes acompañar.'],art:'escucha-activa',bg:'#DDEBF3',ink:'#293D55',color:'#385E7F'},
 {id:'autocuidado',place:'Cuidado cotidiano',title:'Date tiempo',accent:'para ti.',body:'Descansar y poner límites también son formas de cuidar tu bienestar.',tips:['Busca momentos de descanso y actividades que disfrutes.','Si el malestar persiste, busca apoyo profesional.'],art:'autocuidado',bg:'#F6EBD8',ink:'#39334C',color:'#645080'},
 {id:'redes',place:'Redes de apoyo',title:'No tienes que hacerlo',accent:'en soledad.',body:'Una persona de confianza puede ser el comienzo de una red que te acompaña.',tips:['Acércate a amistades, familiares o referentes seguros.','Respeta los límites y la privacidad de los demás.'],art:'redes-de-apoyo',bg:'#E6DDF2',ink:'#39334C',color:'#645080'},
 {id:'ayuda',place:'Orientación profesional',title:'Pedir ayuda',accent:'está bien.',body:'No necesitas esperar a sentirte peor. Puedes acudir a tu EPS o a un servicio de salud.',tips:['Línea 106: orientación en salud mental.','En peligro inmediato, llama al 123 o acude a urgencias.'],art:'pedir-ayuda',bg:'#DDEBF3',ink:'#293D55',color:'#385E7F'},
 {id:'proteccion',place:'Convivencia sin violencia',title:'El respeto',accent:'no es negociable.',body:'Ninguna forma de violencia está justificada. Tu seguridad y dignidad importan.',tips:['Busca un lugar seguro y apoyo de confianza.','Ante peligro inmediato, llama al 123.'],art:'convivencia-sin-violencia',bg:'#F6EBD8',ink:'#39334C',color:'#645080'},
 {id:'postal',place:'Mi compromiso',title:'Una comunidad',accent:'que sabe escuchar.',body:'Comparte un compromiso de cuidado y respeto. Tu participación es voluntaria.',tips:[],art:'compromiso',bg:'#3B3455',ink:'#FFF5E7',color:'#D8C8F0'}
]
export const actions=['Escuchar sin juzgar.','Respetar las emociones de los demás.','Cuidar mi descanso y mis límites.','Acompañar sin presionar.','Promover la búsqueda de ayuda.','Rechazar toda forma de violencia.']
export const motifs=['M3 4H21V16H10L4 21V16H3ZM8 10H16','M12 21L4 13Q0 6 6 4Q10 3 12 8Q14 3 18 4Q24 6 20 13Z','M4 13Q9 6 14 13T24 13M4 19Q9 12 14 19T24 19M12 3V7','M3 18Q6 10 12 15Q18 10 21 18M7 8A3 3 0 1 0 7 2A3 3 0 0 0 7 8M17 8A3 3 0 1 0 17 2A3 3 0 0 0 17 8','M12 3V21M3 12H21M5 5H19V19H5Z','M12 3L21 7V13Q21 19 12 22Q3 19 3 13V7ZM8 12L11 15L16 9']
export const styles=['Diálogo','Conexiones','Jardín','Manifiesto','Bitácora','Horizonte','Mosaico','Sello','Encuentro','Raíces'] as const
export const publicStops=stops
export const examples:Record<string,{label:string;detail:string}[]>={
 emociones:[{label:'Alegría',detail:'Disfrutar un momento agradable y compartirlo si quieres.'},{label:'Tristeza',detail:'Permitirte sentir y buscar compañía cuando la necesites.'},{label:'Miedo',detail:'Reconocer lo que te inquieta y buscar seguridad.'},{label:'Enojo',detail:'Tomar distancia si es necesario y expresar límites sin agredir.'}],
 escucha:[{label:'Estar presente',detail:'Deja a un lado las distracciones y escucha a su ritmo.'},{label:'Validar',detail:'Puedes decir: gracias por confiar en mí.'},{label:'Acompañar',detail:'Ofrece compañía sin imponer soluciones.'}],
 autocuidado:[{label:'Descansar',detail:'Un descanso breve también cuenta.'},{label:'Moverte',detail:'Busca una actividad agradable, a tu propio ritmo.'},{label:'Poner límites',detail:'Puedes decir que no y pedir tiempo.'}],
 redes:[{label:'Personas de confianza',detail:'Busca a alguien que te escuche y respete.'},{label:'Comunidad',detail:'Una escuela, grupo o referente seguro puede acompañarte.'},{label:'Profesionales',detail:'Los servicios de salud pueden orientar y atender tu bienestar.'}]
}
export function readLocal<T>(key:string,fallback:T):T{try{const v=localStorage.getItem('narrux:salud-mental:'+key);return v===null?fallback:JSON.parse(v) as T}catch{return fallback}}
export function saveLocal(key:string,value:unknown){try{localStorage.setItem('narrux:salud-mental:'+key,JSON.stringify(value))}catch{/* El recorrido sigue disponible. */}}
