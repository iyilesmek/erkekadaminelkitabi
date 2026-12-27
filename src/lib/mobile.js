/**
 * Mobil (Capacitor) yerel köprüsü.
 *
 * Web derlemesinde bu dosya yalnızca `isNative()` false döndürür; hiçbir
 * native eklenti çalıştırılmaz. Android/iOS paketinde:
 *  - StatusBar: koyu arka plan, açık ikonlar
 *  - SplashScreen: uygulama hazır olunca gizle
 *  - App: Android donanım geri tuşu (geçmiş varsa geri, yoksa uygulamayı kapat)
 *  - Network: çevrimdışı durum şeridi
 *  - Keyboard: WebView'ı klavye açılınca yeniden boyutlandır
 *  - Preferences: depolama aynası (storage.js)
 *
 * Service worker mobilde kaydedilmez (bkz. register-sw.js).
 */
import { Capacitor } from '@capacitor/core'
import { initNativeStorage } from './storage.js'

export const isNative = () => {
  try {
    return Capacitor.isNativePlatform()
  } catch {
    return false
  }
}

export const nativePlatform = () => {
  try {
    return Capacitor.getPlatform()
  } catch {
    return 'web'
  }
}

const OFFLINE_ID = 'ea-offline-bar'

function setOfflineUi(offline) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.classList.toggle('is-offline', Boolean(offline))
  let bar = document.getElementById(OFFLINE_ID)
  if (!bar && offline) {
    bar = document.createElement('div')
    bar.id = OFFLINE_ID
    bar.className = 'ea-offline-bar'
    bar.setAttribute('role', 'status')
    bar.setAttribute('aria-live', 'polite')
    bar.textContent = 'Çevrimdışısın — içerikler cihazda güvenle çalışmaya devam eder.'
    document.body.appendChild(bar)
  }
  if (bar && !offline) bar.remove()
}

let nativeBooted = false

/**
 * Mobil başlatma. Web'de hemen döner; native'de splash açıkken eklentileri
 * hazırlar, Preferences aynasını yükler ve sonra splash'i kapatır.
 */
export async function initNative() {
  // Depolama aynası her iki ortamda da güvenli (web'de no-op).
  await initNativeStorage()

  if (!isNative() || nativeBooted || typeof window === 'undefined') return
  nativeBooted = true

  document.documentElement.classList.add('is-native', `is-${nativePlatform()}`)

  try {
    const [{ StatusBar, Style }, { SplashScreen }, { App }, { Network }, { Keyboard }] = await Promise.all([
      import('@capacitor/status-bar'),
      import('@capacitor/splash-screen'),
      import('@capacitor/app'),
      import('@capacitor/network'),
      import('@capacitor/keyboard'),
    ])

    // Durum çubuğu: koyu zemin, açık ikonlar (uygulama teması koyu lacivert).
    try {
      await StatusBar.setOverlaysWebView({ overlay: false })
      if (nativePlatform() === 'android') {
        await StatusBar.setBackgroundColor({ color: '#0a0a0c' })
      }
      await StatusBar.setStyle({ style: Style.Dark })
    } catch {
      /* Durum çubuğu desteklenmiyorsa yoksay */
    }

    // Klavye: arama alanı odaklanınca içerik yeniden boyutlansın.
    try {
      if (nativePlatform() === 'android') {
        await Keyboard.setResizeMode({ mode: 'body' })
      }
    } catch {
      /* yoksay */
    }

    // Çevrimdışı durum.
    try {
      const status = await Network.getStatus()
      setOfflineUi(!status.connected)
      await Network.addListener('networkStatusChange', (s) => setOfflineUi(!s.connected))
    } catch {
      /* yoksay */
    }

    // Android donanım geri tuşu.
    try {
      await App.addListener('backButton', async ({ canGoBack }) => {
        // Açık bir modal varsa önce onu kapat (Esc tuşu ile aynı davranış).
        const modal = document.querySelector('.ea-modal-backdrop')
        if (modal) {
          document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
          return
        }
        if (canGoBack && window.history.length > 1) {
          window.history.back()
          return
        }
        const atRoot = window.location.pathname === '/' || window.location.pathname.endsWith('/index.html')
        if (atRoot) {
          await App.exitApp()
        } else {
          window.location.assign('/')
        }
      })
    } catch {
      /* yoksay */
    }

    // Uygulama arka plandan dönünce tema/splash tutarlılığı.
    try {
      await App.addListener('appStateChange', ({ isActive }) => {
        if (isActive) document.documentElement.classList.remove('is-background')
        else document.documentElement.classList.add('is-background')
      })
    } catch {
      /* yoksay */
    }

    // İlk boyama tamamlandığında splash'i gizle.
    try {
      await SplashScreen.hide({ fadeOutDuration: 200 })
    } catch {
      /* yoksay */
    }
  } catch {
    /* Capacitor eklentileri yoksa web davranışıyla devam et */
  }
}

export { setOfflineUi }
