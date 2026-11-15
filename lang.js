// Offers the page in the reader's own language, once, without redirecting.
// The alternates come from the page's hreflang links; the wording is in the reader's language.
(() => {
  const T = {
    en: ['This page is also in English', 'Close'],
    de: ['Diese Seite gibt es auch auf Deutsch', 'Schließen'],
    es: ['Esta página también está en español', 'Cerrar'],
    fr: ['Cette page existe aussi en français', 'Fermer'],
    it: ['Questa pagina è disponibile anche in italiano', 'Chiudi'],
    'pt-BR': ['Esta página também está em português', 'Fechar'],
    ja: ['このページは日本語でもご覧いただけます', '閉じる'],
    ko: ['이 페이지는 한국어로도 볼 수 있습니다', '닫기'],
    'zh-Hans': ['此页面也有简体中文版', '关闭'],
    ru: ['Эта страница есть и на русском', 'Закрыть'],
    ar: ['هذه الصفحة متوفرة أيضًا بالعربية', 'إغلاق'],
    hi: ['यह पेज हिन्दी में भी है', 'बंद करें'],
  };
  let dismissed = false;
  try { dismissed = localStorage.getItem('abt-lang-bar') === '1'; } catch (_) {}
  if (dismissed) return;
  const here = document.documentElement.lang;
  const alts = {};
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((l) => { alts[l.hreflang] = l.href; });
  const pick = (tag) => {
    const t = tag.toLowerCase();
    if (t.startsWith('pt')) return 'pt-BR';
    if (t.startsWith('zh')) return /hant|tw|hk|mo/.test(t) ? null : 'zh-Hans';
    const base = t.split('-')[0];
    return T[base] ? base : null;
  };
  let want = null;
  for (const tag of navigator.languages || [navigator.language]) {
    const c = pick(tag || '');
    if (c) { want = c; break; }
  }
  if (!want || want === here || !alts[want]) return;
  const bar = document.createElement('div');
  bar.className = 'lang-bar';
  bar.lang = want;
  bar.dir = want === 'ar' ? 'rtl' : 'ltr';
  const a = document.createElement('a');
  a.href = alts[want];
  a.hreflang = want;
  a.textContent = T[want][0];
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', T[want][1]);
  close.addEventListener('click', () => {
    bar.remove();
    try { localStorage.setItem('abt-lang-bar', '1'); } catch (_) {}
  });
  bar.append(a, close);
  document.body.prepend(bar);
})();
