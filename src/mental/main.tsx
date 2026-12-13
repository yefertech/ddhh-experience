import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { Mental } from './Mental'
createRoot(document.getElementById('root')!).render(<StrictMode><Mental/></StrictMode>)
