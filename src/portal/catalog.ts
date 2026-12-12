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
export const campaigns:readonly Campaign[]=[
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
