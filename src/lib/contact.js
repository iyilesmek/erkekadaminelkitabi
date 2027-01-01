/**
 * Uygulama geliştirici / destek iletişim bilgisi (tek kaynak).
 *
 * Web, Android ve iOS aynı değeri kullanır. Gerekirse `.env` içindeki
 * `VITE_SUPPORT_EMAIL` ile derleme sırasında değiştirilebilir.
 */
export const SUPPORT_EMAIL = import.meta.env.VITE_SUPPORT_EMAIL || 'nehirdijital.dev@gmail.com'

export const SUPPORT_MAILTO = `mailto:${SUPPORT_EMAIL}?subject=Erkek%20Adam%C4%B1n%20El%20Kitab%C4%B1%20-%20Destek`
