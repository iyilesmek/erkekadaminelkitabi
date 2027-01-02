/**
 * Web AdSense yardımcıları (yalnızca web; native'de çağrılmaz).
 * Kimlik tanımlı değilse hiçbir harici istek yapılmaz.
 */
let scriptRequested = false

export function loadAdSenseScript(client) {
  if (typeof document === 'undefined' || !client || scriptRequested) return
  scriptRequested = true
  if (document.querySelector('script[data-ea-adsense]')) return
  const script = document.createElement('script')
  script.async = true
  script.crossOrigin = 'anonymous'
  script.dataset.eaAdsense = '1'
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`
  document.head.appendChild(script)
}

export function pushAdSense() {
  try {
    if (window.adsbygoogle) window.adsbygoogle.push({})
    else {
      window.adsbygoogle = window.adsbygoogle || []
      window.adsbygoogle.push({})
    }
  } catch {
    /* reklam engelleyici veya ağ hatası: yoksay */
  }
}
