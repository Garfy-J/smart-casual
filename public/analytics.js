// Google Analytics 4. Paste your measurement ID between the quotes. While it is empty, nothing loads from Google.
// In the data stream's Enhanced measurement settings, switch off Outbound clicks: share links carry nicknames.
const GA_ID = '';

(() => {
  if (!/^G-[A-Z0-9]+$/.test(GA_ID)) return;
  const KEY = 'ga-choice', el = (t, p) => Object.assign(document.createElement(t), p);
  // Visitors in the EU, UK, Switzerland and neighbours are asked first. The time zone is a close guess, not proof.
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  const ask = /^Europe\/|^Atlantic\/(Azores|Canary|Faroe|Madeira|Reykjavik)|^Arctic\/|^Asia\/(Nicosia|Famagusta)|^GB|^Eire$|^Portugal$|^Poland$|^Iceland$/.test(zone);
  let choice = null, on = false, bar = null;
  try { choice = localStorage.getItem(KEY); } catch {}
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };

  function start() {
    window['ga-disable-' + GA_ID] = false;
    if (on) return;
    on = true;
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    // The part after # can hold a player's nickname, so only the plain address is sent.
    gtag('config', GA_ID, { page_location: location.origin + location.pathname + location.search, allow_google_signals: false, allow_ad_personalization_signals: false });
    document.head.append(el('script', { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID }));
  }

  const NAMES = { arrive: 'challenge_open', start: 'game_start', dare: 'challenge_accept', out: 'game_over', finish: 'game_complete', studio: 'share_studio_open', share: 'share' };
  window.track = (e, k, length, language) => {
    if (!on || !NAMES[e] || window['ga-disable-' + GA_ID]) return;
    const p = { round_length: length, game_language: language };
    if (e === 'start') p.venue = k;
    if (e === 'out') p.question_number = Number(k);
    if (e === 'share') { p.method = k; p.content_type = 'game_result'; }
    gtag('event', NAMES[e], p);
  };

  const TEXT = {
    en: ['Can we use Google Analytics cookies to see how the game is played?', 'Yes', 'No', 'Cookie choice'],
    zh: ['可以用 Google Analytics 的 Cookie 了解大家怎么玩吗？', '可以', '不用', 'Cookie 选择'],
    tw: ['可以用 Google Analytics 的 Cookie 了解大家怎麼玩嗎？', '可以', '不用', 'Cookie 選擇'],
    ja: ['遊ばれ方を知るため、Google Analytics の Cookie を使ってもよいですか？', 'はい', 'いいえ', 'Cookie の設定'],
    ko: ['게임 이용 방식을 알기 위해 Google Analytics 쿠키를 사용해도 될까요?', '네', '아니요', '쿠키 설정'],
    es: ['¿Podemos usar cookies de Google Analytics para saber cómo se juega?', 'Sí', 'No', 'Cookies'],
    fr: ['Pouvons-nous utiliser les cookies de Google Analytics pour voir comment on joue ?', 'Oui', 'Non', 'Cookies'],
    pt: ['Podemos usar cookies do Google Analytics para ver como o jogo é jogado?', 'Sim', 'Não', 'Cookies'],
    hi: ['खेल कैसे खेला जाता है, यह जानने के लिए क्या हम Google Analytics कुकी इस्तेमाल करें?', 'हाँ', 'नहीं', 'कुकी विकल्प'],
    ar: ['هل يمكننا استخدام ملفات تعريف الارتباط من Google Analytics لمعرفة كيف تُلعب اللعبة؟', 'نعم', 'لا', 'ملفات تعريف الارتباط']
  };
  const words = () => TEXT[document.getElementById('lang')?.value] || TEXT.en;
  function decide(yes) {
    try { localStorage.setItem(KEY, yes ? 'yes' : 'no'); } catch {}
    bar?.remove(); bar = null;
    if (yes) return start();
    window['ga-disable-' + GA_ID] = true;
    document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^_ga/.test(n)).forEach(n => {
      for (const d of ['', ';domain=' + location.hostname, ';domain=.' + location.hostname]) document.cookie = n + '=;max-age=0;path=/' + d;
    });
  }
  function show() {
    if (bar) return;
    const t = words();
    bar = el('div', { id: 'cookies' });
    bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', t[3]);
    bar.append(el('p', { textContent: t[0] }), el('button', { className: 'btn', textContent: t[2], onclick: () => decide(false) }), el('button', { className: 'btn', textContent: t[1], onclick: () => decide(true) }));
    document.body.append(bar);
  }
  if (!ask || choice === 'yes') start();
  addEventListener('DOMContentLoaded', () => {
    if (!ask) return;
    const again = el('button', { id: 'cookieBtn', onclick: show });
    const label = () => { again.textContent = words()[3]; if (bar) { bar.remove(); bar = null; show(); } };
    document.getElementById('home')?.append(again);
    document.getElementById('lang')?.addEventListener('change', label);
    setTimeout(() => { label(); if (!choice) show(); }, 600);
  });
})();
