import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/manrope'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/fraunces'
import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/components.css'
import './styles/modules.css'
import './styles/dossier.css'
import './styles/theme.css'
import './styles/stats.css'
import './styles/index.css'
import App from './App.jsx'

// GitHub Pages alt dizininde (/erkekadaminelkitabi/) çalışırken router'ın
// yolu doğru eşleştirmesi için base'i basename olarak ver.
const basename = (import.meta.env.BASE_URL || '/').replace(/\/$/, '') || '/'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
