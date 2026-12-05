import { donCivico, type DonCivicoId } from './donCivico'

type RightId = Exclude<DonCivicoId, 'bienvenida'>
type Editorial = { short: string; message: string; description: string; accent: string; light: string; motif: string; source: string }

// Las temáticas y su orden provienen de las pancartas. Los textos son
// adaptaciones pedagógicas, no citas literales ni una lista exhaustiva.
const editorial: Record<RightId, Editorial> = {
  'recreacion-deporte': { short:'Recreación y el deporte', message:'Disfrutar también es un derecho.', description:'Todas las personas tienen derecho al descanso, la recreación y la práctica deportiva, con oportunidades de participar sin discriminación.', accent:'#567d40', light:'#f4efbe', motif:'play', source:'DUDH, art. 24; Constitución, art. 52' },
  'vida-digna': { short:'Vida digna', message:'Vivir, no solo sobrevivir.', description:'Toda persona merece condiciones de vida adecuadas: alimentación, vivienda, salud y bienestar para desarrollarse con dignidad.', accent:'#b66a46', light:'#fff0cf', motif:'home', source:'DUDH, art. 25; Constitución, art. 1' },
  'vejez-digna': { short:'Vejez digna', message:'La dignidad no tiene edad.', description:'Las personas mayores tienen derecho al respeto, la autonomía, la protección y la participación en la vida de su comunidad.', accent:'#8c6aa8', light:'#f9e8ed', motif:'years', source:'DUDH, arts. 1 y 25; Constitución, art. 46' },
  'participacion': { short:'Participación', message:'Tu voz cuenta.', description:'Podemos participar en las decisiones públicas, elegir a nuestros representantes y contribuir a construir nuestra comunidad.', accent:'#b18436', light:'#fff3c8', motif:'vote', source:'DUDH, art. 21; Constitución, art. 40' },
  'cultura': { short:'Cultura', message:'Crear es parte de ser humanos.', description:'Todas las personas pueden disfrutar del arte, participar en la vida cultural y expresar sus tradiciones y conocimientos.', accent:'#aa62a2', light:'#fae1ed', motif:'culture', source:'DUDH, art. 27; Constitución, art. 70' },
  'libre-expresion': { short:'Libre expresión', message:'Las ideas merecen ser escuchadas.', description:'Tenemos derecho a expresar opiniones, buscar y compartir información, respetando los derechos de las demás personas.', accent:'#c07b44', light:'#fff0d2', motif:'voice', source:'DUDH, art. 19; Constitución, art. 20' },
  'paz': { short:'Paz', message:'La paz se construye juntos.', description:'En Colombia, la paz es un derecho y un deber. Podemos contribuir a ella mediante el diálogo y la convivencia sin violencia.', accent:'#57917b', light:'#edf5d7', motif:'peace', source:'Constitución, art. 22; DUDH, art. 28' },
  'libertad-cultos-religion': { short:'Libertad de cultos y religión', message:'La libertad también es elegir qué creer.', description:'Cada persona puede elegir, cambiar, practicar o no profesar una religión o creencia, sin ser discriminada por ello.', accent:'#9473b0', light:'#faf0da', motif:'belief', source:'DUDH, art. 18; Constitución, arts. 18 y 19' },
  'vida': { short:'Vida', message:'Cada vida importa.', description:'Toda persona tiene derecho a la vida. Su protección y el respeto de la integridad humana son fundamentales.', accent:'#c76262', light:'#ffe6d2', motif:'life', source:'DUDH, art. 3; Constitución, art. 11' },
  'seguridad': { short:'Seguridad', message:'Vivir sin miedo.', description:'Tenemos derecho a la seguridad personal y a la protección frente a amenazas y violencias, con respeto por nuestra libertad y dignidad.', accent:'#529776', light:'#edf5d8', motif:'shield', source:'DUDH, art. 3; Constitución, arts. 2 y 12' },
  'educacion': { short:'Educación', message:'Aprender abre caminos.', description:'La educación es un derecho que nos permite desarrollar capacidades, acceder al conocimiento y participar plenamente en la sociedad.', accent:'#598db5', light:'#eaf3f8', motif:'learn', source:'DUDH, art. 26; Constitución, art. 67' },
}
export const rights = donCivico.flatMap(asset => asset.id === 'bienvenida' ? [] : [{ ...asset, ...editorial[asset.id] }])
export type Right = typeof rights[number]
