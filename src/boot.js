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
import './styles/site.css'
import './styles/states.css'
import './styles/settings.css'
import './styles/mobile.css'

import { registerServiceWorker } from './lib/register-sw.js'
import { initUpdateLayer } from './lib/update.js'
import { initIap } from './lib/iap.js'
import { registerAdAction } from './lib/ads.js'

registerServiceWorker()
initUpdateLayer()
initIap()
registerAdAction()

// Yakalanmayan Promise redlerini sessizce yutmamak için tek merkezden ele al.
// Üretimde kullanıcıya ayrıntı gösterilmez; yalnızca geliştirici konsoluna yazılır.
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    if (import.meta.env.DEV) {
      console.error('[EA] Yakalanmayan Promise hatası:', event.reason)
    }
    event.preventDefault()
  })
}
