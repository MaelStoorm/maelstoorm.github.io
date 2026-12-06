/* İstek / öneri kutusu. Sayfanın sağ alt köşesinde durur; dili <html lang> değerinden alır.
   Mesaj, form servisi üzerinden destek e-posta adresine gönderilir; gönderilemezse
   kullanıcının kendi e-posta programı açılır. */
(function () {
  'use strict';
  if (window.__geri || window.self !== window.top) return;
  window.__geri = 1;

  var ADRES = 'egementughan@gmail.com';
  var UC = 'https://formsubmit.co/ajax/' + ADRES;
  var en = (document.documentElement.lang || 'tr').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    dugme: 'Feedback', baslik: 'Requests and suggestions',
    alt: 'Missing a tool? Found a bug? Tell us and we will look into it.',
    turler: [['Suggestion', 'oneri'], ['Bug', 'hata'], ['Request', 'istek']],
    mesaj: 'Your message', mesajPh: 'What should we add or fix?',
    eposta: 'Email (optional, if you want a reply)',
    gonder: 'Send', gonderiyor: 'Sending…', kapat: 'Close',
    bos: 'Please write a message first.',
    tamam: 'Thank you! Your message has been sent.',
    olmadi: 'Could not send from here.', mail: 'Send by email instead',
    not: 'Your message is sent to us by email. Please do not include personal information.'
  } : {
    dugme: 'İstek / öneri', baslik: 'İstek ve önerileriniz',
    alt: 'Eksik bir araç mı var, bir hata mı gördünüz? Yazın, bakalım.',
    turler: [['Öneri', 'oneri'], ['Hata', 'hata'], ['İstek', 'istek']],
    mesaj: 'Mesajınız', mesajPh: 'Ne ekleyelim, neyi düzeltelim?',
    eposta: 'E-posta (isteğe bağlı, cevap isterseniz)',
    gonder: 'Gönder', gonderiyor: 'Gönderiliyor…', kapat: 'Kapat',
    bos: 'Önce bir mesaj yazın.',
    tamam: 'Teşekkürler! Mesajınız bize ulaştı.',
    olmadi: 'Buradan gönderilemedi.', mail: 'E-postayla gönder',
    not: 'Mesajınız bize e-postayla ulaşır. Lütfen kişisel bilgi yazmayın.'
  };

  var css = '.gb-d{position:fixed;right:16px;bottom:calc(var(--geri-b,16px) + env(safe-area-inset-bottom,0px));z-index:40;display:flex;align-items:center;gap:7px;' +
    'background:#1b1c1a;color:#fff;border:0;border-radius:999px;padding:10px 15px;font:700 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.18)}' +
    '.gb-d:hover{background:#000}.gb-d svg{flex:none}' +
    '.gb-p{position:fixed;right:16px;bottom:calc(var(--geri-b,16px) + env(safe-area-inset-bottom,0px));z-index:41;width:min(360px,calc(100vw - 24px));max-height:calc(100vh - 32px);overflow:auto;' +
    'background:#fff;color:#1b1c1a;border:1px solid #dedcd3;border-radius:16px;padding:16px;box-shadow:0 12px 40px rgba(0,0,0,.2);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
    '.gb-p[hidden],.gb-d[hidden]{display:none}' +
    '.gb-p h2{font-size:17px;font-weight:800;margin:0 28px 2px 0;line-height:1.25}.gb-p p{margin:0 0 10px;color:#62665f;font-size:13.5px}' +
    '.gb-x{position:absolute;top:10px;right:10px;width:32px;height:32px;border:0;border-radius:8px;background:transparent;color:#62665f;font-size:20px;line-height:1;cursor:pointer}.gb-x:hover{background:#f2f1ec;color:#1b1c1a}' +
    '.gb-t{display:flex;gap:6px;margin:0 0 10px;padding:0;border:0}.gb-t label{flex:1;cursor:pointer}.gb-t input{position:absolute;opacity:0}' +
    '.gb-t span{display:block;text-align:center;border:1px solid #dedcd3;border-radius:9px;padding:7px 4px;font-size:13.5px;font-weight:600;color:#62665f}' +
    '.gb-t input:checked+span{background:#1b1c1a;border-color:#1b1c1a;color:#fff}.gb-t input:focus-visible+span{outline:3px solid #1b1c1a;outline-offset:2px}' +
    '.gb-p label.gb-l{display:block;font-size:13px;font-weight:600;color:#62665f;margin:0 0 4px}' +
    '.gb-p textarea,.gb-p input[type=email]{display:block;width:100%;box-sizing:border-box;border:1px solid #dedcd3;border-radius:9px;padding:9px 10px;font:inherit;color:inherit;background:#fff;outline:none;margin:0 0 10px}' +
    '.gb-p textarea{min-height:104px;resize:vertical}.gb-p textarea:focus,.gb-p input[type=email]:focus{border-color:#1b1c1a}' +
    '.gb-g{width:100%;border:0;border-radius:10px;background:#1b1c1a;color:#fff;font:700 15px/1 inherit;padding:12px;cursor:pointer}.gb-g:disabled{opacity:.6;cursor:default}' +
    '.gb-g:focus-visible,.gb-x:focus-visible,.gb-d:focus-visible,.gb-m:focus-visible{outline:3px solid #1b1c1a;outline-offset:2px}' +
    '.gb-n{font-size:12px!important;margin:8px 0 0!important}.gb-s{font-size:14px!important;color:#1b1c1a!important;margin:8px 0 0!important}.gb-s.h{color:#b93a2c!important}' +
    '.gb-m{display:inline-block;margin-top:6px;color:#1b1c1a;font-weight:700}.gb-hp{position:absolute;left:-9999px}' +
    '@media (max-width:520px){.gb-d{right:12px;padding:10px 13px}.gb-p{right:12px}}@media print{.gb-d,.gb-p{display:none}}' +
    '@media (prefers-reduced-motion:no-preference){@keyframes gb-in{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}@keyframes gb-d-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}' +
    '.gb-p:not([hidden]){animation:gb-in .22s cubic-bezier(.2,.7,.3,1);transform-origin:bottom right}.gb-d{animation:gb-d-in .3s .6s cubic-bezier(.2,.7,.3,1) backwards;transition:transform .15s ease,background-color .15s ease}' +
    '.gb-d:hover{transform:translateY(-2px)}.gb-d:active,.gb-g:active{transform:scale(.97)}.gb-g{transition:transform .12s ease,opacity .15s ease}' +
    '.gb-t span{transition:background-color .15s ease,color .15s ease,border-color .15s ease}.gb-s:not([hidden]){animation:gb-d-in .2s ease-out}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function el(tag, attrs, text) {
    var e = document.createElement(tag), k;
    for (k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }

  var dugme = el('button', { type: 'button', class: 'gb-d', 'aria-expanded': 'false', 'aria-controls': 'gb-panel' });
  dugme.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/></svg>';
  dugme.appendChild(document.createTextNode(T.dugme));

  var panel = el('form', { class: 'gb-p', id: 'gb-panel', hidden: '', novalidate: '', 'aria-labelledby': 'gb-h' });
  var kapat = el('button', { type: 'button', class: 'gb-x', 'aria-label': T.kapat }, '×');
  var tur = el('fieldset', { class: 'gb-t' });
  T.turler.forEach(function (t, i) {
    var l = el('label'), inp = el('input', { type: 'radio', name: 'gb-tur', value: t[1] });
    if (i === 0) inp.checked = true;
    l.appendChild(inp); l.appendChild(el('span', {}, t[0])); tur.appendChild(l);
  });
  var mesaj = el('textarea', { id: 'gb-mesaj', maxlength: '2000', placeholder: T.mesajPh, required: '' });
  var eposta = el('input', { type: 'email', id: 'gb-eposta', autocomplete: 'email', maxlength: '120' });
  var bal = el('input', { type: 'text', class: 'gb-hp', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true', name: '_honey' });
  var gonder = el('button', { type: 'submit', class: 'gb-g' }, T.gonder);
  var durum = el('p', { class: 'gb-s', role: 'status', hidden: '' });
  panel.appendChild(kapat);
  panel.appendChild(el('h2', { id: 'gb-h' }, T.baslik));
  panel.appendChild(el('p', {}, T.alt));
  panel.appendChild(tur);
  panel.appendChild(el('label', { class: 'gb-l', for: 'gb-mesaj' }, T.mesaj));
  panel.appendChild(mesaj);
  panel.appendChild(el('label', { class: 'gb-l', for: 'gb-eposta' }, T.eposta));
  panel.appendChild(eposta);
  panel.appendChild(bal);
  panel.appendChild(gonder);
  panel.appendChild(durum);
  panel.appendChild(el('p', { class: 'gb-n' }, T.not));

  function ac() { panel.hidden = false; dugme.hidden = true; dugme.setAttribute('aria-expanded', 'true'); mesaj.focus(); }
  function kapa() { panel.hidden = true; dugme.hidden = false; dugme.setAttribute('aria-expanded', 'false'); dugme.focus(); }
  function bildir(metin, hata) { durum.hidden = false; durum.className = 'gb-s' + (hata ? ' h' : ''); durum.textContent = metin; }
  dugme.addEventListener('click', ac);
  kapat.addEventListener('click', kapa);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) kapa(); });

  panel.addEventListener('submit', function (e) {
    e.preventDefault();
    var m = mesaj.value.trim();
    if (!m) { bildir(T.bos, true); mesaj.focus(); return; }
    if (bal.value) { bildir(T.tamam); return; }
    var secili = panel.querySelector('input[name="gb-tur"]:checked').value;
    var veri = { _subject: 'Site geri bildirimi: ' + secili, _template: 'table', _captcha: 'false', tur: secili, mesaj: m, eposta: eposta.value.trim() || '-', sayfa: location.href, dil: en ? 'en' : 'tr' };
    gonder.disabled = true; gonder.textContent = T.gonderiyor; durum.hidden = true;
    fetch(UC, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(veri) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (String(j.success) !== 'true') throw new Error('red'); mesaj.value = ''; bildir(T.tamam); })
      .catch(function () {
        bildir(T.olmadi + ' ', true);
        var a = el('a', { class: 'gb-m', href: 'mailto:' + ADRES + '?subject=' + encodeURIComponent(veri._subject) + '&body=' + encodeURIComponent(m + '\n\n' + location.href) }, T.mail);
        durum.appendChild(a);
      })
      .then(function () { gonder.disabled = false; gonder.textContent = T.gonder; });
  });

  // Sayfanın altında sabit duran bir çubuk varsa (ör. telefonda Jalon'un sekme çubuğu) düğme onun üstüne çıkar.
  function yerles() {
    var h = 0, w = window.innerWidth, vh = window.innerHeight;
    var ust = document.elementsFromPoint(w - 40, vh - 6);
    for (var i = 0; i < ust.length; i++) {
      var e = ust[i];
      if (e === dugme || e === panel || dugme.contains(e) || panel.contains(e)) continue;
      for (var n = e; n && n !== document.body; n = n.parentElement) {
        if (getComputedStyle(n).position === 'fixed') {
          var r = n.getBoundingClientRect();
          if (r.bottom >= vh - 2 && r.height < vh * 0.4 && r.width > w * 0.6) h = Math.max(h, vh - r.top);
          break;
        }
      }
    }
    var b = h ? (h + 12) + 'px' : '';
    dugme.style.bottom = b; panel.style.bottom = b;
  }
  var yt;
  function yerlesSonra() { clearTimeout(yt); yt = setTimeout(yerles, 120); }
  window.addEventListener('resize', yerlesSonra);
  document.addEventListener('click', yerlesSonra, true);

  function ekle() { document.body.appendChild(dugme); document.body.appendChild(panel); yerlesSonra(); setTimeout(yerles, 1200); }
  if (document.body) ekle(); else document.addEventListener('DOMContentLoaded', ekle);
})();
