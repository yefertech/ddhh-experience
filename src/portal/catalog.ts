// Catálogo público. Cada presentación tiene su propia entrada HTML y recursos.
// No se incluyen campañas ficticias ni se publica contenido en preparación.
export type Campaign = {
  id:string
  href:string
  title:string
  category:string
  date:string
  dateLabel:string
  headline:readonly [string,string]
  description:string
  format:string
  cover:string
  coverAlt:string
  palette:{surface:string;ink:string;accent:string;muted:string}
}
export const DDHH_PATH='/campanas/derechos-humanos/'
export const POLVORA_PATH='/campanas/prevencion-polvora/'
// Destino permanente del material impreso y compartido, también desde previews.
export const POLVORA_PUBLIC_URL='https://ddhh-experience.netlify.app'+POLVORA_PATH
export const campaigns:readonly Campaign[]=[
  {id:'seguridad-vial',href:'/campanas/seguridad-vial/',title:'El camino también es de todos',category:'Seguridad vial y cultura ciudadana',date:'2026',dateLabel:'Todo el año',headline:['Compartimos la vía,','cuidamos la vida.'],description:'Recorre Gachetá con Don Cívico, explora señales y descubre cómo compartir la vía con seguridad.',format:'8 escenas · Recorrido interactivo',cover:'assets/seguridad-vial/bienvenida.webp',coverAlt:'Don Cívico con chaleco reflectante',palette:{surface:'#123f50',ink:'#fff4dd',accent:'#f5c542',muted:'#d5e0e5'}},
  {id:'salud-mental',href:'/campanas/salud-mental/',title:'Está bien hablar',category:'Salud mental y convivencia',date:'2026',dateLabel:'Todo el año',headline:['Lo que sientes importa.','No tienes que cargar con todo en silencio.'],description:'Explora con Don Cívico las emociones, la escucha activa, el autocuidado y las redes de apoyo.',format:'8 escenas · Recorrido interactivo',cover:'assets/salud-mental/bienvenida.webp',coverAlt:'Don Cívico invita a conversar con un corazón de fieltro',palette:{surface:'#F6EBD8',ink:'#39334C',accent:'#B9A6D9',muted:'#A8C8DC'}},
  {id:'bienestar-animal',href:'/campanas/bienestar-animal/',title:'Ellos también son familia',category:'Bienestar animal y tenencia responsable',date:'2026',dateLabel:'Todo el año',headline:['Una vida que cuidamos,','una familia que crece.'],description:'Descubre junto a Don Cívico cómo cuidar, adoptar y proteger a los animales. Crea tu postal de compromiso.',format:'8 escenas · Recorrido interactivo',cover:'assets/bienestar-animal/bienvenida.webp',coverAlt:'Don Cívico cuida a un perro y un gato',palette:{surface:'#F2E5D1',ink:'#49372D',accent:'#B66D50',muted:'#879C7D'}},
  {id:'gacheta-empieza-por-ti',href:'/campanas/gacheta-empieza-por-ti/',title:'Gachetá empieza por ti',category:'Cultura ciudadana y territorio',date:'2026',dateLabel:'Todo el año',headline:['El lugar que soñamos,','lo construimos juntos.'],description:'Recorre Gachetá con Don Cívico, descubre pequeños gestos y crea tu postal de cultura ciudadana.',format:'9 escenas · Recorrido interactivo',cover:'assets/ciudadania/bienvenida.webp',coverAlt:'Don Cívico invita a recorrer el municipio',palette:{surface:'#344630',ink:'#fff4dc',accent:'#e9b861',muted:'#c7d1a1'}},
  {
    id:'prevencion-polvora',href:POLVORA_PATH,title:'Celebra sin pólvora',category:'Prevención y cultura ciudadana',date:'2026-12',dateLabel:'Diciembre · 2026',headline:['Que brillen los recuerdos.','No la pólvora.'],description:'Junto a Don Cívico, descubre cómo proteger a tu familia, cuidar a los animales y celebrar sin riesgos.',format:'9 escenas · Experiencia interactiva',cover:'assets/polvora/farol.webp',coverAlt:'Don Cívico saluda con un farol de luz cálida',palette:{surface:'#182b40',ink:'#fff4df',accent:'#f4c66c',muted:'#edd7bc'}
  },
  {
    id:'derechos-humanos',
    href:DDHH_PATH,
    title:'Día de los Derechos Humanos',
    category:'Cultura ciudadana',
    date:'2026-12-10',
    dateLabel:'10 dic · 2026',
    headline:['Diferentes historias.','Los mismos derechos.'],
    description:'Descubre junto a Don Cívico los derechos que nos unen, elige tus compromisos y crea tu tarjeta.',
    format:'8 escenas · Experiencia interactiva',
    cover:'assets/don-civico/webp/bienvenida-800.webp',
    coverAlt:'La familia de Don Cívico',
    palette:{surface:'#204d40',ink:'#f6f0dd',accent:'#f7d66b',muted:'#d6e4d0'}
  }
]
