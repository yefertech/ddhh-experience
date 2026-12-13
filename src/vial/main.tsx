import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import '../ciudadania/Ciudadania.css'
import { Vial } from './Vial'
createRoot(document.getElementById('root')!).render(<StrictMode><Vial/></StrictMode>)
