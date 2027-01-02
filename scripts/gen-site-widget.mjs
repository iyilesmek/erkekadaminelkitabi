/**
 * public/site-widget.js üretir.
 *
 * Bağımsız Vite siteleri (futbol, arabalar) React kabuğunu paylaşmadığı için
 * "Ayarlar > Hata Bildir" modalı ve native AdMob alt banner'ı bu hafif,
 * bağımlılıksız vanilla betikle sağlanır. Sürüm, e-posta ve reklam kimlikleri
 * derleme sırasında gömülür; harici istek yapmaz.
 */
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const version = String(pkg.version || '1.0.0')
const m = version.match(/^(\d+)\.(\d+)\.(\d+)/)
const versionCode = m ? Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3]) : 10000

const readEnv = (key, fallback = '') => {
  if (process.env[key] !== undefined && process.env[key] !== '') return process.env[key]
  try {
    const envFile = fs.readFileSync(path.join(root, '.env'), 'utf8')
    const line = envFile.split(/\r?\n/).find((l) => l.trim().startsWith(key + '='))
    if (line) return line.slice(line.indexOf('=') + 1).trim()
  } catch {
    /* yoksay */
  }
  return fallback
}

const cfg = {
  appName: 'Erkek Adamın El Kitabı',
  version,
  versionCode,
  email: 'nehirdijital.dev@gmail.com',
  developer: 'Nehir Dijital',
  location: 'Ankara, Türkiye',
  privacyUrl: '/privacy-policy.html',
  supportUrl: '/destek/',
  adsEnabled: readEnv('VITE_ADS_ENABLED', '1') !== '0',
  testMode: readEnv('VITE_ADMOB_TEST_MODE', '1') !== '0',
  bannerAndroid: readEnv('VITE_ADMOB_BANNER_ID_ANDROID', ''),
  bannerIos: readEnv('VITE_ADMOB_BANNER_ID_IOS', ''),
  testBannerAndroid: 'ca-app-pub-3940256099942544/6300978111',
  testBannerIos: 'ca-app-pub-3940256099942544/2934735716',
  interstitialAndroid: readEnv('VITE_ADMOB_INTERSTITIAL_ID_ANDROID', ''),
  interstitialIos: readEnv('VITE_ADMOB_INTERSTITIAL_ID_IOS', ''),
  rewardedAndroid: readEnv('VITE_ADMOB_REWARDED_ID_ANDROID', ''),
  rewardedIos: readEnv('VITE_ADMOB_REWARDED_ID_IOS', ''),
  testInterstitialAndroid: 'ca-app-pub-3940256099942544/1033173712',
  testInterstitialIos: 'ca-app-pub-3940256099942544/4411468910',
  testRewardedAndroid: 'ca-app-pub-3940256099942544/5224354917',
  testRewardedIos: 'ca-app-pub-3940256099942544/1712485313',
  interstitialEvery: 3,
  maxInterstitialsPerDay: 3,
  maxRewardedPerDay: 5,
  rewardedFreeHours: 24,
  removeAdsPrice: '499,00 TL',
}

const script = `/* Üretildi: scripts/gen-site-widget.mjs — elle düzenlemeyin. */
(function () {
  'use strict';
  var CFG = ${JSON.stringify(cfg, null, 2)};
  if (window.__eaSiteWidgetLoaded) return;
  window.__eaSiteWidgetLoaded = true;

  var CSS = [
    '.ea-w-btn{position:fixed;right:16px;bottom:62px;z-index:2147483000;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;border-radius:999px;border:1px solid rgba(200,150,79,.4);background:rgba(12,12,16,.84);color:#f4eee2;font:600 12px/1 "Segoe UI",system-ui,sans-serif;cursor:pointer;backdrop-filter:blur(10px);box-shadow:0 8px 24px -12px rgba(0,0,0,.8)}',
    '.ea-w-btn:hover{border-color:rgba(200,150,79,.7);background:rgba(200,150,79,.22)}',
    '.ea-w-btn svg{width:15px;height:15px}',
    '.ea-w-back{position:fixed;inset:0;z-index:2147483001;display:grid;place-items:center;padding:18px;background:rgba(5,6,9,.72);backdrop-filter:blur(4px)}',
    '.ea-w-modal{width:min(560px,100%);max-height:88vh;overflow:auto;border:1px solid #2a2a30;border-radius:16px;background:#121216;color:#f4f1ea;font:14px/1.6 "Segoe UI",system-ui,sans-serif;box-shadow:0 30px 80px rgba(0,0,0,.55)}',
    '.ea-w-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:18px 20px 12px;border-bottom:1px solid #2a2a30}',
    '.ea-w-kicker{display:block;margin-bottom:3px;font-size:9.5px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#c8964f}',
    '.ea-w-head h2{margin:0;font-size:18px;font-weight:650}',
    '.ea-w-close{display:grid;place-items:center;width:32px;height:32px;border:1px solid #2a2a30;border-radius:9px;background:transparent;color:#a9a7a2;font-size:18px;line-height:1;cursor:pointer}',
    '.ea-w-body{padding:16px 20px 20px;display:grid;gap:10px}',
    '.ea-w-lead{margin:0;font-size:12.8px;color:#a9a7a2;line-height:1.65}',
    '.ea-w-facts{display:grid;gap:5px;margin:0;padding:11px 13px;border:1px solid #2a2a30;border-radius:11px;background:#17171d;font-size:12px}',
    '.ea-w-facts div{display:flex;justify-content:space-between;gap:12px}',
    '.ea-w-facts dt{color:#a9a7a2}.ea-w-facts dd{margin:0;text-align:right;overflow-wrap:anywhere}',
    '.ea-w-facts a{color:#e2b978}',
    '.ea-w-label{font-size:12px;font-weight:650}',
    '.ea-w-label span{color:#f87171}',
    '.ea-w-ta{width:100%;min-height:110px;padding:10px 11px;border:1px solid #2a2a30;border-radius:10px;background:#17171d;color:#f4f1ea;font:inherit;font-size:13px;line-height:1.55;resize:vertical;box-sizing:border-box}',
    '.ea-w-ta:focus{outline:2px solid #c8964f;outline-offset:1px}',
    '.ea-w-hint{display:flex;justify-content:space-between;gap:10px;font-size:11px;color:#6f7889}',
    '.ea-w-err{margin:0;font-size:12px;color:#f87171}',
    '.ea-w-actions{display:flex;flex-wrap:wrap;gap:8px}',
    '.ea-w-actions button,.ea-w-actions a{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:0 13px;border-radius:10px;font:600 12.5px/1 "Segoe UI",system-ui,sans-serif;cursor:pointer;text-decoration:none}',
    '.ea-w-primary{border:0;background:linear-gradient(135deg,#e2b978,#c8964f);color:#14110a}',
    '.ea-w-ghost{border:1px solid #2a2a30;background:transparent;color:#f4f1ea}',
    '.ea-w-primary:disabled,.ea-w-ghost:disabled{opacity:.6;cursor:default}',
    '.ea-w-note{margin:0;font-size:11.3px;color:#6f7889;line-height:1.6}',
    '.ea-w-adbox{display:grid;gap:8px;margin-top:4px;padding:11px 13px;border:1px dashed #2a2a30;border-radius:11px;background:#17171d}',
    '.ea-w-adtitle{font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#c8964f}',
    '.ea-w-toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,16px);opacity:0;z-index:2147483002;padding:10px 15px;border-radius:10px;background:#10241c;border:1px solid rgba(52,211,153,.45);color:#b9f6d8;font:600 12px/1.4 "Segoe UI",system-ui,sans-serif;pointer-events:none;transition:all .18s ease}',
    '.ea-w-toast.on{opacity:1;transform:translate(-50%,0)}',
    '.ea-w-toast.err{background:#2a1414;border-color:rgba(248,113,113,.45);color:#fecaca}',
    'html.ea-has-banner body{padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}',
    'html.ea-has-banner .ea-w-btn{bottom:calc(84px + env(safe-area-inset-bottom,0px))}',
    '@media (max-width:720px){.ea-w-btn{min-height:44px;height:44px;bottom:calc(64px + env(safe-area-inset-bottom,0px));padding:0 15px;font-size:13px}.ea-w-modal{border-radius:14px}.ea-w-actions button,.ea-w-actions a{min-height:44px;flex:1 1 auto;justify-content:center}.ea-w-ta{font-size:16px}.ea-w-close{width:40px;height:40px}}'
  ].join('\\n');

  var GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';

  function platformInfo() {
    try {
      var c = window.Capacitor;
      if (c && typeof c.isNativePlatform === 'function' && c.isNativePlatform()) {
        var p = typeof c.getPlatform === 'function' ? String(c.getPlatform()) : 'native';
        if (p === 'android') return { native: true, key: 'android', label: 'Mobil - Android' };
        if (p === 'ios') return { native: true, key: 'ios', label: 'Mobil - iOS' };
        return { native: true, key: p, label: 'Mobil - ' + p };
      }
    } catch (e) {}
    return { native: false, key: 'web', label: 'Web' };
  }

  function ensureStyle() {
    if (document.getElementById('ea-w-style')) return;
    var st = document.createElement('style');
    st.id = 'ea-w-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  var toastEl = null, toastTimer = 0;
  function toast(msg, isErr) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'ea-w-toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.toggle('err', !!isErr);
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 3600);
  }

  function copyText(text, cb) {
    var done = false;
    function fin(ok) { if (done) return; done = true; cb(ok); }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { fin(true); }, function () { fallback(); });
        setTimeout(function () { if (!done) fallback(); }, 1200);
        return;
      }
    } catch (e) {}
    fallback();
    function fallback() {
      if (done) return;
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta); fin(ok);
      } catch (e) { fin(false); }
    }
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function buildReport(message) {
    var p = platformInfo();
    var clean = String(message || '').replace(/\\r\\n/g, '\\n').trim().slice(0, 4000);
    var subject = '[Hata Bildirimi] ' + CFG.appName + ' ' + CFG.version + ' - ' + p.label;
    var lines = [
      '--- Hata Bildirimi ---',
      'Uygulama: ' + CFG.appName,
      'Sürüm: ' + CFG.version + ' (' + CFG.versionCode + ')',
      'Platform: ' + p.label,
      'Tarih: ' + new Date().toISOString(),
      'Kaynak: ' + (location.pathname || '/'),
      '',
      '--- Açıklama ---',
      clean,
      '',
      'İletişim: ' + CFG.email
    ];
    var body = lines.join('\\n');
    return {
      subject: subject,
      plain: subject + '\\n\\n' + body,
      mailto: 'mailto:' + CFG.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
    };
  }

  var modal = null, submitting = false, unlockTimer = 0;

  function closeModal() {
    if (submitting) return;
    if (modal) { modal.remove(); modal = null; }
    document.removeEventListener('keydown', onKey, true);
  }
  function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); closeModal(); } }

  function openModal() {
    if (modal) return;
    ensureStyle();
    var p = platformInfo();
    modal = document.createElement('div');
    modal.className = 'ea-w-back';
    modal.innerHTML =
      '<div class="ea-w-modal" role="dialog" aria-modal="true" aria-label="Ayarlar ve Hata Bildir">' +
        '<div class="ea-w-head"><div><span class="ea-w-kicker">Ayarlar</span><h2>' + esc(CFG.appName) + '</h2></div>' +
        '<button type="button" class="ea-w-close" aria-label="Ayarları kapat">×</button></div>' +
        '<div class="ea-w-body">' +
          '<p class="ea-w-lead">Bir hata, eksik bilgi veya bozuk sayfa mı buldunuz? Aşağıya yazın; uygulama adı, sürüm ve platform bilgisi rapora otomatik eklenir.</p>' +
          '<dl class="ea-w-facts">' +
            '<div><dt>Uygulama</dt><dd>' + esc(CFG.appName) + '</dd></div>' +
            '<div><dt>Sürüm</dt><dd>' + esc(CFG.version) + ' (' + CFG.versionCode + ')</dd></div>' +
            '<div><dt>Platform</dt><dd>' + esc(p.label) + '</dd></div>' +
            '<div><dt>Gönderilecek adres</dt><dd>' + esc(CFG.email) + '</dd></div>' +
            '<div><dt>Geliştirici</dt><dd>' + esc(CFG.developer) + ' · ' + esc(CFG.location) + '</dd></div>' +
          '</dl>' +
          '<label class="ea-w-label" for="ea-w-msg">Hata açıklaması <span aria-hidden="true">*</span></label>' +
          '<textarea id="ea-w-msg" class="ea-w-ta" rows="5" maxlength="4000" placeholder="Örn: Futbol bölümünde arama yapınca sonuçlar boş geliyor..."></textarea>' +
          '<div class="ea-w-hint"><span>En az 10 karakter. Kişisel bilgi yazmayın.</span><span class="ea-w-count">0/4000</span></div>' +
          '<p class="ea-w-err" role="alert" hidden></p>' +
          '<div class="ea-w-actions">' +
            '<button type="button" class="ea-w-primary" data-act="mail">E-posta ile gönder</button>' +
            '<button type="button" class="ea-w-ghost" data-act="copy">Kopyala</button>' +
            '<a class="ea-w-ghost" href="' + esc(CFG.privacyUrl) + '">Gizlilik Politikası</a>' +
            '<a class="ea-w-ghost" href="' + esc(CFG.supportUrl) + '">Destek</a>' +
          '</div>' +
          '<p class="ea-w-note">Rapor cihazınızdan otomatik gönderilmez; e-posta uygulamanız açılır ve siz gönderirsiniz. İsterseniz kopyalayıp <strong>' + esc(CFG.email) + '</strong> adresine yapıştırabilirsiniz.</p>' +
          '<div class="ea-w-adbox">' +
            '<span class="ea-w-adtitle">Reklamlar</span>' +
            '<p class="ea-w-note" data-ad-status>Kişiselleştirilmemiş, aile dostu reklamlar. Reklamları kalıcı kaldırmak için ana sayfada <strong>Ayarlar &gt; Reklamı Kaldır</strong> (' + esc(CFG.removeAdsPrice) + ', tek seferlik).</p>' +
            '<div class="ea-w-actions">' +
              '<button type="button" class="ea-w-ghost" data-act="reward" hidden>Kısa reklam izle · 24 saat reklamsız</button>' +
              '<a class="ea-w-ghost" href="../">Ana sayfaya git</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    document.addEventListener('keydown', onKey, true);

    var ta = modal.querySelector('#ea-w-msg');
    var errEl = modal.querySelector('.ea-w-err');
    var cnt = modal.querySelector('.ea-w-count');
    var mailBtn = modal.querySelector('[data-act="mail"]');
    var copyBtn = modal.querySelector('[data-act="copy"]');
    var closeBtn = modal.querySelector('.ea-w-close');
    var rewardBtn = modal.querySelector('[data-act="reward"]');
    var adStatus = modal.querySelector('[data-ad-status]');
    if (adStatus && isAdFree()) {
      adStatus.textContent = localStorageFree()
        ? 'Reklamlar kaldırıldı. Bu cihazda hiçbir reklam gösterilmiyor. Teşekkürler!'
        : 'Ödüllü reklamla reklamsız süre devam ediyor.';
      if (rewardBtn) rewardBtn.hidden = true;
    }
    if (rewardBtn && !rewardBtn.hidden) {
      rewardBtn.hidden = !(platformInfo().native && setRewardAdId(platformInfo()) && rewardedLeft() > 0);
      rewardBtn.addEventListener('click', function () {
        rewardBtn.disabled = true;
        showRewarded().then(function (ok) {
          rewardBtn.disabled = false;
          if (ok) {
            toast('Ödüllü reklam tamamlandı: 24 saat reklamsız kullanım aktif.');
            if (adStatus) adStatus.textContent = 'Ödüllü reklamla reklamsız süre devam ediyor (24 saat).';
            rewardBtn.hidden = true;
            removeNativeBanner();
          } else {
            toast('Ödüllü reklam şu anda gösterilemiyor.', true);
          }
        });
      });
    }

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    ta.addEventListener('input', function () { cnt.textContent = ta.value.length + '/4000'; if (!errEl.hidden) { errEl.hidden = true; errEl.textContent = ''; } });
    setTimeout(function () { ta.focus(); }, 30);

    function validate() {
      var clean = ta.value.trim();
      if (!clean) { errEl.textContent = 'Lütfen hatayı kısaca açıklayın. Boş mesaj gönderilemez.'; errEl.hidden = false; return null; }
      if (clean.length < 10) { errEl.textContent = 'Açıklama en az 10 karakter olmalı.'; errEl.hidden = false; return null; }
      errEl.hidden = true; errEl.textContent = '';
      return clean;
    }
    function lock() {
      submitting = true; mailBtn.disabled = true; copyBtn.disabled = true;
      clearTimeout(unlockTimer);
      unlockTimer = setTimeout(function () { submitting = false; mailBtn.disabled = false; copyBtn.disabled = false; }, 1400);
    }
    mailBtn.addEventListener('click', function () {
      if (submitting) return;
      var clean = validate(); if (!clean) return;
      lock();
      var r = buildReport(clean);
      try { window.location.href = r.mailto; toast('E-posta uygulaması açılıyor. Rapor hazır konu ve gövdeyle geldi.'); }
      catch (e) { toast('E-posta uygulaması açılamadı. Raporu kopyalayıp gönderebilirsiniz.', true); }
    });
    copyBtn.addEventListener('click', function () {
      if (submitting) return;
      var clean = validate(); if (!clean) return;
      lock();
      var r = buildReport(clean);
      copyText(r.plain, function (ok) {
        if (ok) toast('Hata raporu panoya kopyalandı. E-posta uygulamasına yapıştırabilirsiniz.');
        else toast('Panoya kopyalanamadı. Lütfen metni seçip elle kopyalayın.', true);
      });
    });
  }

  function addButton() {
    if (document.querySelector('.ea-w-btn')) return;
    ensureStyle();
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ea-w-btn';
    b.setAttribute('aria-label', 'Ayarlar ve Hata Bildir');
    b.innerHTML = GEAR + '<span>Ayarlar</span>';
    b.addEventListener('click', openModal);
    document.body.appendChild(b);
  }

  function readNum(k) { var n = Number(localStorage.getItem(k)); return isFinite(n) && n > 0 ? n : 0; }
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function dayCount(key) { return localStorage.getItem('ea:ads:day') === todayKey() ? readNum(key) : 0; }
  function bumpDay(key) { localStorage.setItem('ea:ads:day', todayKey()); localStorage.setItem(key, String(dayCount(key) + 1)); }
  function localStorageFree() { return localStorage.getItem('ea:iap:removeads') === '1'; }
  function freeUntil() { var v = readNum('ea:ads:freeUntil'); return v > Date.now() ? v : 0; }
  function isAdFree() { return localStorageFree() || freeUntil() > 0; }
  function rewardedLeft() { return Math.max(0, CFG.maxRewardedPerDay - dayCount('ea:ads:rewToday')); }

  function adBannerId(p) {
    if (!CFG.adsEnabled || isAdFree()) return '';
    var id = p.key === 'ios' ? CFG.bannerIos : CFG.bannerAndroid;
    if (id) return id;
    if (!CFG.testMode) return '';
    return p.key === 'ios' ? CFG.testBannerIos : CFG.testBannerAndroid;
  }
  function setInterstitialAdId(p) {
    if (!CFG.adsEnabled || isAdFree()) return '';
    var id = p.key === 'ios' ? CFG.interstitialIos : CFG.interstitialAndroid;
    if (id) return id;
    if (!CFG.testMode) return '';
    return p.key === 'ios' ? CFG.testInterstitialIos : CFG.testInterstitialAndroid;
  }
  function setRewardAdId(p) {
    if (!CFG.adsEnabled || isAdFree()) return '';
    var id = p.key === 'ios' ? CFG.rewardedIos : CFG.rewardedAndroid;
    if (id) return id;
    if (!CFG.testMode) return '';
    return p.key === 'ios' ? CFG.testRewardedIos : CFG.testRewardedAndroid;
  }
  function getAdMob() {
    var cap = window.Capacitor;
    return cap && cap.Plugins && cap.Plugins.AdMob;
  }
  function removeNativeBanner() {
    try { var ad = getAdMob(); if (ad && ad.removeBanner) ad.removeBanner(); } catch (e) {}
    document.documentElement.classList.remove('ea-has-banner');
  }
  function showRewarded() {
    return new Promise(function (resolve) {
      var p = platformInfo();
      if (!p.native || isAdFree() || rewardedLeft() <= 0) return resolve(false);
      var id = setRewardAdId(p);
      if (!id) return resolve(false);
      var ad = getAdMob();
      if (!ad || !ad.prepareRewardVideoAd) return resolve(false);
      Promise.resolve(ad.prepareRewardVideoAd({ adId: id, isTesting: CFG.testMode, npa: true }))
        .then(function () { return ad.showRewardVideoAd(); })
        .then(function (reward) {
          if (reward) {
            bumpDay('ea:ads:rewToday');
            localStorage.setItem('ea:ads:freeUntil', String(Date.now() + CFG.rewardedFreeHours * 3600 * 1000));
            resolve(true);
          } else resolve(false);
        }).catch(function () { resolve(false); });
    });
  }
  function maybeShowInterstitial() {
    var p = platformInfo();
    if (!p.native || !CFG.adsEnabled || isAdFree()) return;
    var actions = readNum('ea:ads:actions') + 1;
    localStorage.setItem('ea:ads:actions', String(actions));
    if (actions % CFG.interstitialEvery !== 0) return;
    if (dayCount('ea:ads:intToday') >= CFG.maxInterstitialsPerDay) return;
    var id = setInterstitialAdId(p);
    if (!id) return;
    var ad = getAdMob();
    if (!ad || !ad.prepareInterstitial) return;
    setTimeout(function () {
      if (isAdFree()) return;
      Promise.resolve(ad.prepareInterstitial({ adId: id, isTesting: CFG.testMode, npa: true }))
        .then(function () { return ad.showInterstitial(); })
        .then(function () { bumpDay('ea:ads:intToday'); })
        .catch(function () {});
    }, 1100);
  }

  function showNativeBanner() {
    var p = platformInfo();
    if (!p.native) return;
    if (isAdFree()) { document.documentElement.classList.remove('ea-has-banner'); return; }
    var id = adBannerId(p);
    if (!id) return;
    try {
      var cap = window.Capacitor;
      var ad = cap && cap.Plugins && cap.Plugins.AdMob;
      if (!ad || !ad.initialize) return;
      Promise.resolve(ad.initialize({
        initializeForTesting: CFG.testMode,
        tagForChildDirectedTreatment: true,
        tagForUnderAgeOfConsent: true,
        maxAdContentRating: 'General'
      })).then(function () {
        return ad.showBanner({
          adId: id,
          adSize: 'ADAPTIVE_BANNER',
          position: 'BOTTOM_CENTER',
          margin: 0,
          isTesting: CFG.testMode,
          npa: true
        });
      }).then(function () {
        document.documentElement.classList.add('ea-has-banner');
      }).catch(function () {});
    } catch (e) {}
  }

  function init() {
    if (!document.body) return;
    addButton();
    showNativeBanner();
    maybeShowInterstitial();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
`

const outPath = path.join(root, 'public', 'site-widget.js')
fs.writeFileSync(outPath, script, 'utf8')
console.log(`✓ public/site-widget.js yazıldı (${Math.round(script.length / 1024)} KB, sürüm ${version})`)
