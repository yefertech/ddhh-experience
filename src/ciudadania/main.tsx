import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { Ciudadania } from './Ciudadania'
createRoot(document.getElementById('root')!).render(<StrictMode><Ciudadania/></StrictMode>)
