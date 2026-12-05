import { rights, type Right } from './rights'

export type CommitmentRight = Right['id']
export type Suggestion = { id: string; label: string; text: string; symbol: string }
export type Commitment = { rightId: CommitmentRight | null; suggestionIds: string[] }
export const emptyCommitment: Commitment = { rightId: null, suggestionIds: [] }
const s = (id: string, label: string, text: string, symbol: string): Suggestion => ({ id, label, text, symbol })

// Acciones voluntarias, concretas y breves, no condiciones para ejercer derechos.
export const suggestions: Record<CommitmentRight, readonly Suggestion[]> = {
  'recreacion-deporte': [s('incluir','Incluir','Invitar a todos a jugar.','people'),s('juego-limpio','Juego limpio','Practicar el juego limpio.','star'),s('espacios','Espacios','Cuidar los espacios deportivos.','leaf')],
  'vida-digna': [s('respeto','Respeto','Tratar a todos con dignidad.','heart'),s('solidaridad','Solidaridad','Apoyar a quien lo necesita.','hands'),s('bienestar','Bienestar','Cuidar nuestro bienestar común.','leaf')],
  'vejez-digna': [s('escuchar','Escuchar','Escuchar a las personas mayores.','voice'),s('autonomia','Autonomía','Respetar sus decisiones.','check'),s('acompanar','Acompañar','Acompañar sin excluir.','people')],
  'participacion': [s('dialogar','Dialogar','Escuchar otras propuestas.','voice'),s('participar','Participar','Participar en mi comunidad.','people'),s('informarme','Informarme','Informarme antes de decidir.','book')],
  'cultura': [s('tradiciones','Tradiciones','Valorar nuestras tradiciones.','star'),s('crear','Crear','Compartir el arte y la cultura.','art'),s('diversidad','Diversidad','Respetar otras expresiones culturales.','people')],
  'libre-expresion': [s('escuchar','Escuchar','Escuchar opiniones diferentes.','voice'),s('respeto','Respeto','Expresarme sin agredir.','heart'),s('verificar','Verificar','Verificar antes de compartir.','check')],
  'paz': [s('dialogo','Diálogo','Resolver conflictos con diálogo.','voice'),s('empatia','Empatía','Escuchar antes de juzgar.','heart'),s('convivencia','Convivencia','Rechazar toda forma de violencia.','peace')],
  'libertad-cultos-religion': [s('respeto','Respeto','Respetar todas las creencias.','heart'),s('libertad','Libertad','Respetar a quien no profesa religión.','star'),s('convivencia','Convivencia','Convivir sin discriminar por creencias.','people')],
  'vida': [s('cuidar','Cuidar','Cuidar mi vida y la de los demás.','heart'),s('ayudar','Ayudar','Pedir ayuda ante una emergencia.','hands'),s('no-violencia','No violencia','Rechazar las agresiones.','peace')],
  'seguridad': [s('prevencion','Prevención','Prevenir riesgos en mi entorno.','shield'),s('alertar','Alertar','Avisar a las autoridades ante riesgos.','voice'),s('cuidado','Cuidado','Respetar la integridad de los demás.','heart')],
  'educacion': [s('aprender','Aprender','Seguir aprendiendo cada día.','book'),s('compartir','Compartir','Compartir lo que sé.','hands'),s('inclusion','Inclusión','Promover el aprendizaje sin exclusión.','people')],
}

export function getCommitmentSuggestions(value: Commitment): Suggestion[] {
  if (!value.rightId) return []
  return suggestions[value.rightId].filter(item => value.suggestionIds.includes(item.id))
}
export function selectCommitmentRight(value: Commitment, rightId: CommitmentRight): Commitment {
  return value.rightId === rightId ? value : { rightId, suggestionIds: [] }
}
export function toggleCommitmentSuggestion(value: Commitment, id: string): Commitment {
  if (!value.rightId || !suggestions[value.rightId].some(item => item.id === id)) return value
  return { ...value, suggestionIds: value.suggestionIds.includes(id) ? value.suggestionIds.filter(item=>item!==id) : [...value.suggestionIds,id] }
}
export function randomCommitment(previous: Commitment, random = Math.random): Commitment {
  // Primero sortea un derecho distinto al anterior; luego dos sugerencias sin reemplazo.
  const pool = rights.filter(right => right.id !== previous.rightId)
  const right = pool[Math.floor(random()*pool.length)] ?? pool[0]
  const options = [...suggestions[right.id]]
  const first = options.splice(Math.floor(random()*options.length),1)[0]
  const second = options[Math.floor(random()*options.length)]
  return { rightId:right.id, suggestionIds:[first.id,second.id] }
}
