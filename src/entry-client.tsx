import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'

const container = document.getElementById('root')!
// No build, o HTML já vem pré-renderizado: o React apenas "hidrata" o conteúdo existente.
// O 404.html é servido em qualquer URL inexistente, então ele sempre renderiza a página 404.
const path = container.dataset.page ?? document.documentElement.dataset.page ?? window.location.pathname

const app = (
  <StrictMode>
    <App path={path} />
  </StrictMode>
)

if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app) // modo dev (vite)
