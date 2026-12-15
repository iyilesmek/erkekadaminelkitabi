/**
 * Tema ön yükleme betiği.
 *
 * React paketi yüklenmeden ÖNCE çalışır; böylece koyu/açık/krem tema
 * ilk boyamada doğru uygulanır (FOUC — yanlış renk bir an görünmesi — önlenir).
 *
 * Harici dosya olarak yüklenir; CSP `script-src 'self'` ile uyumludur.
 * Hiçbir kişisel veri okumaz; yalnızca tema tercihini ve mavi ışık filtresini.
 */
(function () {
  try {
    var root = document.documentElement
    var theme = localStorage.getItem('ea:theme')
    var allowed = { dark: 1, light: 1, cream: 1 }
    if (!theme || !allowed[theme]) {
      var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
      theme = prefersLight ? 'light' : 'dark'
    }
    root.setAttribute('data-theme', theme)

    if (localStorage.getItem('ea:bluelight') === 'on') {
      root.setAttribute('data-bluelight', 'on')
    }

    var colors = { dark: '#0a0a0c', light: '#f4f1ea', cream: '#f7efe0' }
    var meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', colors[theme] || colors.dark)
  } catch (e) {
    /* Depolama kapalıysa varsayılan temayla devam et. */
  }
})()
