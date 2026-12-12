import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { Polvora } from './Polvora'
createRoot(document.getElementById('root')!).render(<StrictMode><Polvora/></StrictMode>)
