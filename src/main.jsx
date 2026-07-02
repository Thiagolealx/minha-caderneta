import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import './index.css'
import App from './App.jsx'

// autoUpdate: o service worker atualiza sozinho e recarrega quando há
// uma nova versão pronta. Também força uma checagem de update ao abrir o app,
// resolvendo o problema de PWA instalado ficar preso em cache antigo.
const updateSW = registerSW({
  immediate: true,
  onRegisteredSW(swUrl, registration) {
    if (registration) {
      registration.update()
    }
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
