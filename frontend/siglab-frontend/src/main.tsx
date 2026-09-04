import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.tsx'
import { UsuariosPage } from './pages/UsuariosPage'
-
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UsuariosPage />
  </StrictMode>,
)
