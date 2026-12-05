import './AmbientField.css'

// Cada capa usa un gradiente vectorial de bordes difusos, sin filtros de
// desenfoque a pantalla completa, canvas ni trabajo por fotograma en React.
export function AmbientField() {
  return (
    <div className="ambient-field" aria-hidden="true">
      <div className="ambient-blob ambient-blob--one"><div className="ambient-color" /></div>
      <div className="ambient-blob ambient-blob--two"><div className="ambient-color" /></div>
      <div className="ambient-blob ambient-blob--three"><div className="ambient-color" /></div>
      <div className="ambient-blob ambient-blob--four"><div className="ambient-color" /></div>
      <div className="ambient-veil" />
    </div>
  )
}
