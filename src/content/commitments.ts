import { rights, type Right } from './rights'

export type CommitmentRight = Right['id']
export type Suggestion = { id: string; label: string; text: string; symbol: string }
export type Commitment = { rightId: CommitmentRight | null; suggestionIds: string[] }
export const MAX_COMMITMENTS = 3
export const emptyCommitment: Commitment = { rightId: null, suggestionIds: [] }
const s = (id: string, label: string, text: string, symbol: string): Suggestion => ({ id, label, text, symbol })

// Acciones cívicas breves y concretas. Elegir al menos una permite crear la tarjeta,
// pero nunca constituye una condición para ejercer los derechos.
export const suggestions: Record<CommitmentRight, readonly Suggestion[]> = {
  'recreacion-deporte': [s("incluir","Incluir","Promover el juego inclusivo.","people"),s("juego-limpio","Juego limpio","Practicar el juego limpio.","star"),s("espacios","Espacios","Cuidar los espacios deportivos.","leaf"),s("animar","Respeto","Fomentar el respeto en el deporte.","star"),s("descansar","Descanso","Respetar el tiempo de descanso.","heart"),s("equipo","Equipo","Promover el trabajo en equipo.","people")],
  'vida-digna': [s("respeto","Respeto","Tratar a todas las personas con dignidad.","heart"),s("solidaridad","Solidaridad","Brindar apoyo a quien lo necesite.","hands"),s("bienestar","Bienestar","Promover el bienestar colectivo.","leaf"),s("equidad","Equidad","Rechazar la discriminación.","check"),s("alimentos","Alimentos","Evitar el desperdicio de alimentos.","leaf"),s("cuidado","Cuidado","Cuidar los espacios comunitarios.","home")],
  'vejez-digna': [s("escuchar","Escuchar","Escuchar a las personas mayores.","voice"),s("autonomia","Autonomía","Respetar la autonomía de las personas mayores.","check"),s("acompanar","Acompañar","Promover el acompañamiento digno.","people"),s("paciencia","Paciencia","Brindar un trato paciente y respetuoso.","heart"),s("apoyo","Apoyo","Ofrecer apoyo cuando sea solicitado.","hands"),s("inclusion","Inclusión","Promover la participación de las personas mayores.","people")],
  'participacion': [s("dialogar","Diálogo","Escuchar otras propuestas.","voice"),s("participar","Participar","Participar en espacios comunitarios.","people"),s("informarme","Informarse","Tomar decisiones informadas.","book"),s("proponer","Proponer","Proponer soluciones comunitarias.","star"),s("cooperar","Cooperar","Apoyar iniciativas comunitarias.","hands"),s("respetar","Respeto","Respetar las decisiones democráticas.","check")],
  'cultura': [s("tradiciones","Tradiciones","Valorar las tradiciones locales.","star"),s("crear","Crear","Compartir el arte y la cultura.","art"),s("diversidad","Diversidad","Respetar la diversidad cultural.","people"),s("patrimonio","Patrimonio","Proteger el patrimonio cultural.","home"),s("aprender","Aprender","Aprender de otras culturas.","book"),s("apoyar","Apoyar","Apoyar a los artistas locales.","hands")],
  'libre-expresion': [s("escuchar","Escuchar","Escuchar opiniones diferentes.","voice"),s("respeto","Respeto","Expresar ideas con respeto.","heart"),s("verificar","Verificar","Verificar la información antes de difundirla.","check"),s("dialogo","Diálogo","Promover el diálogo respetuoso.","voice"),s("verdad","Veracidad","Evitar la difusión de rumores.","check"),s("pluralidad","Pluralidad","Respetar la diversidad de opiniones.","people")],
  'paz': [s("dialogo","Diálogo","Resolver conflictos con diálogo.","voice"),s("empatia","Empatía","Escuchar antes de juzgar.","heart"),s("convivencia","Convivencia","Rechazar toda forma de violencia.","peace"),s("perdon","Reconciliar","Promover la reconciliación.","heart"),s("cooperar","Acuerdos","Construir acuerdos pacíficos.","hands"),s("tolerancia","Tolerancia","Respetar las diferencias.","people")],
  'libertad-cultos-religion': [s("respeto","Respeto","Respetar todas las creencias.","heart"),s("libertad","Libertad","Respetar la libertad de conciencia.","star"),s("convivencia","Convivencia","Convivir sin discriminación.","people"),s("dialogo","Diálogo","Promover el diálogo entre creencias.","voice"),s("autonomia","Autonomía","Respetar las decisiones de fe.","check"),s("pluralidad","Pluralidad","Valorar la diversidad religiosa.","people")],
  'vida': [s("cuidar","Cuidar","Proteger la vida.","heart"),s("ayudar","Auxilio","Solicitar ayuda ante emergencias.","hands"),s("no-violencia","No violencia","Rechazar las agresiones.","peace"),s("prudencia","Prudencia","Promover la seguridad vial.","shield"),s("escuchar","Escuchar","Escuchar a quien necesita apoyo.","voice"),s("prevenir","Prevenir","Prevenir situaciones de riesgo.","check")],
  'seguridad': [s("prevencion","Prevención","Prevenir riesgos en la comunidad.","shield"),s("alertar","Alertar","Informar riesgos a las autoridades.","voice"),s("cuidado","Cuidado","Respetar la integridad de las personas.","heart"),s("convivir","Convivir","Resolver desacuerdos sin violencia.","peace"),s("vial","Cuidado vial","Respetar las normas de tránsito.","check"),s("comunidad","Comunidad","Promover entornos seguros.","people")],
  'educacion': [s("aprender","Aprender","Promover el aprendizaje continuo.","book"),s("compartir","Compartir","Compartir lo que sé.","hands"),s("inclusion","Inclusión","Promover el aprendizaje sin exclusión.","people"),s("lectura","Leer","Fomentar la lectura.","book"),s("respeto","Respeto","Respetar a quienes aprenden y enseñan.","heart"),s("curiosidad","Curiosidad","Fomentar la curiosidad y el conocimiento.","star")],
}

export function getCommitmentSuggestions(value: Commitment): Suggestion[] {
  if (!value.rightId) return []
  return suggestions[value.rightId].filter(item => value.suggestionIds.includes(item.id))
}
export function hasValidCommitment(value: Commitment): boolean {
  return Boolean(value.rightId && getCommitmentSuggestions(value).length >= 1 &&
    value.suggestionIds.length <= MAX_COMMITMENTS &&
    getCommitmentSuggestions(value).length === value.suggestionIds.length)
}
export function selectCommitmentRight(value: Commitment, rightId: CommitmentRight): Commitment {
  return value.rightId === rightId ? value : { rightId, suggestionIds: [] }
}
export function toggleCommitmentSuggestion(value: Commitment, id: string): Commitment {
  if (!value.rightId || !suggestions[value.rightId].some(item => item.id === id)) return value
  if (value.suggestionIds.length >= MAX_COMMITMENTS && !value.suggestionIds.includes(id)) return value
  return { ...value, suggestionIds: value.suggestionIds.includes(id) ? value.suggestionIds.filter(item=>item!==id) : [...value.suggestionIds,id] }
}
// Copia independiente: la escena educativa conserva su orden narrativo.
export function shuffledParticipationRights(random = Math.random): Right[] {
  const order = [...rights]
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1))
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  return order
}
export function randomCommitment(previous: Commitment, random = Math.random): Commitment {
  // Primero sortea un derecho distinto al anterior; luego tres sugerencias sin reemplazo.
  const pool = rights.filter(right => right.id !== previous.rightId)
  const right = pool[Math.floor(random()*pool.length)] ?? pool[0]
  const options = [...suggestions[right.id]]
  const suggestionIds = Array.from({length:MAX_COMMITMENTS},()=>{
    const [item] = options.splice(Math.floor(random()*options.length),1)
    return item.id
  })
  return { rightId:right.id, suggestionIds }
}
