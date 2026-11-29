/* Google Ads: WhatsApp click conversion (counted once per click) */
(function () {
  var ID = 'AW-18378849501';
  var SEND_TO = 'AW-18378849501/y4bgCMz_tLodEN3527tE';
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  window.gtag('js', new Date());
  window.gtag('config', ID);
  window.gtag('config', 'G-5RQP9G006N');

  var KEY = 'ipv_gads_click', fromAd = false;
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('gclid') || q.get('gbraid') || q.get('wbraid') || q.get('gad_source')) {
      localStorage.setItem(KEY, String(Date.now()));
    }
    var t = Number(localStorage.getItem(KEY));
    fromAd = !!t && Date.now() - t < 30 * 864e5;
  } catch (e) {}


  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  var noteG = { en: 'I found you on Google.', es: 'Los encontré en Google.', ar: 'وجدتكم عبر جوجل.', ru: 'Нашёл вас в Google.', tr: "Google'dan yazıyorum." }[lang] || 'I found you on Google.';
  var siteNote = { en: "I'm writing from your website.", es: 'Les escribo desde su sitio web.', ar: 'أكتب لكم من موقعكم.', ru: 'Пишу с вашего сайта.', tr: 'Web sitenizden yazıyorum.' }[lang] || "I'm writing from your website.";
  function addNoteWith(n, text) {
    var i = text.indexOf('!');
    if (i > -1 && i < 12) return text.slice(0, i + 1) + ' ' + n + text.slice(i + 1);
    return n + ' ' + text;
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (!a) return;
    window.gtag('event', 'conversion', { send_to: SEND_TO, transport_type: 'beacon' });
    if (!a.getAttribute('data-gads')) {
      try {
        var u = new URL(a.href);
        var txt = u.searchParams.get('text') || '';
        u.searchParams.set('text', addNoteWith(fromAd ? noteG : siteNote, txt));
        a.href = u.toString();
        a.setAttribute('data-gads', '1');
      } catch (err) {}
    }
  }, true);
})();
