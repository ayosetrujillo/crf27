/* TEX · Acceso al showcase
   Se carga en <head>, antes de pintar la página. La contraseña no aparece
   en el código: solo su huella SHA-256. Es una barrera de cortesía para
   un sitio estático, no una protección real. */
(function () {
  var KEY = 'tex-gate';
  var HASH = '0ed2fa0f134227205d20b4c5b653d84c4e1994c934315ab583a1d83b8c20814a';
  var root = document.documentElement;

  try { if (localStorage.getItem(KEY) === HASH) return; } catch (e) {}

  root.classList.add('gated');

  var css =
    'html.gated, html.gated body { overflow: hidden; }' +
    'html.gated body > *:not(.gate) { visibility: hidden; }' +
    '.gate { position: fixed; inset: 0; z-index: 1000; display: grid; grid-template-columns: 1fr 1fr; background: #fff; color: #121212; font-family: Ubuntu, system-ui, sans-serif; transition: opacity .4s ease; }' +
    '.gate.out { opacity: 0; pointer-events: none; }' +
    '.gate__ph { position: relative; overflow: hidden; background: #f1f2f6; }' +
    '.gate__ph img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 25%; }' +
    '.gate__box { display: flex; flex-direction: column; justify-content: space-between; padding: 48px clamp(24px, 6vw, 96px); overflow-y: auto; }' +
    '.gate__logo { width: 76px; height: auto; display: block; }' +
    '.gate__body { max-width: 420px; margin: 48px 0; }' +
    '.gate__eyebrow { font-size: 11px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: #6e6e6e; margin: 0 0 20px; }' +
    '.gate__text { font-size: 15px; font-weight: 300; line-height: 1.65; margin: 0 0 14px; }' +
    '.gate__text strong { font-weight: 500; }' +
    '.gate__form { margin-top: 40px; }' +
    '.gate__label { display: block; font-size: 11px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; margin-bottom: 10px; }' +
    '.gate__row { display: flex; gap: 8px; }' +
    '.gate__input { flex: 1; min-width: 0; height: 48px; padding: 0 14px; border: 1px solid #c8c8c8; border-radius: 0; font: 400 15px Ubuntu, system-ui, sans-serif; color: #121212; background: #fff; }' +
    '.gate__input:focus { outline: none; border-color: #121212; }' +
    '.gate__input[aria-invalid="true"] { border-color: #e3000d; }' +
    '.gate__btn { height: 48px; padding: 0 28px; border: 0; background: #121212; color: #fff; font: 500 12px Ubuntu, system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; cursor: pointer; }' +
    '.gate__btn:hover { background: #333; }' +
    '.gate__btn:focus-visible { outline: 2px solid #004e9f; outline-offset: 2px; }' +
    '.gate__msg { min-height: 20px; margin: 10px 0 0; font-size: 13px; color: #e3000d; }' +
    '.gate__foot { font-size: 11px; color: #6e6e6e; letter-spacing: .02em; }' +
    '.gate.shake .gate__row { animation: gate-shake .35s; }' +
    '@keyframes gate-shake { 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }' +
    '@media (max-width: 760px) {' +
    '  .gate { grid-template-columns: 1fr; grid-template-rows: 38svh 1fr; }' +
    '  .gate__box { padding: 28px 24px; }' +
    '  .gate__body { margin: 28px 0; }' +
    '  .gate__form { margin-top: 28px; }' +
    '}' +
    '@media (prefers-reduced-motion: reduce) { .gate, .gate.shake .gate__row { transition: none; animation: none; } }';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function build() {
    var gate = document.createElement('div');
    gate.className = 'gate';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-modal', 'true');
    gate.setAttribute('aria-labelledby', 'gate-title');
    gate.innerHTML =
      '<div class="gate__ph"><img src="assets/img/look-mujer-20-1-l.jpg" alt=""></div>' +
      '<div class="gate__box">' +
        '<img class="gate__logo" src="assets/logo/tex.svg" alt="TEX">' +
        '<div class="gate__body">' +
          '<p class="gate__eyebrow" id="gate-title">Acceso restringido</p>' +
          '<p class="gate__text">Este sitio es un proyecto de <strong>Ayose Trujillo</strong>, Director Creativo de <strong>Nota Bene</strong>, concebido exclusivamente como <em>showcase</em>.</p>' +
          '<p class="gate__text">No constituye un proyecto real ni una tienda online operativa. Se trata de una propuesta de carácter visual, desarrollada con el único fin de contextualizar el trabajo presentado.</p>' +
          '<form class="gate__form" novalidate>' +
            '<label class="gate__label" for="gate-pass">Contraseña</label>' +
            '<div class="gate__row">' +
              '<input class="gate__input" id="gate-pass" type="password" autocomplete="current-password" required>' +
              '<button class="gate__btn" type="submit">Entrar</button>' +
            '</div>' +
            '<p class="gate__msg" role="alert" aria-live="assertive"></p>' +
          '</form>' +
        '</div>' +
        '<p class="gate__foot">TEX · Concepto web 2027 · Uso confidencial</p>' +
      '</div>';
    document.body.appendChild(gate);

    var form = gate.querySelector('form');
    var input = gate.querySelector('input');
    var msg = gate.querySelector('.gate__msg');
    input.focus();

    input.addEventListener('input', function () {
      input.removeAttribute('aria-invalid');
      msg.textContent = '';
    });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      sha256(input.value).then(function (h) {
        if (h === HASH) {
          try { localStorage.setItem(KEY, HASH); localStorage.removeItem('tex-guide'); } catch (e) {}
          root.classList.remove('gated');
          gate.classList.add('out');
          setTimeout(function () { gate.remove(); style.remove(); }, 450);
        } else {
          input.setAttribute('aria-invalid', 'true');
          msg.textContent = input.value ? 'Contraseña incorrecta.' : 'Introduce la contraseña.';
          gate.classList.remove('shake'); void gate.offsetWidth; gate.classList.add('shake');
          input.select();
        }
      });
    });
  }

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);

  /* SHA-256: Web Crypto cuando está disponible; si no (p. ej. file:// en
     algunos navegadores), una implementación mínima en JS. */
  function sha256(str) {
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(str)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return ('0' + b.toString(16)).slice(-2);
        }).join('');
      });
    }
    return Promise.resolve(sha256js(str));
  }

  function sha256js(str) {
    var bytes = unescape(encodeURIComponent(str)), i, j;
    var K = [], H = [], isP = function (n) { for (var f = 2; f * f <= n; f++) if (n % f === 0) return false; return true; };
    var frac = function (x) { return ((x - Math.floor(x)) * 4294967296) | 0; };
    for (var n = 2, c = 0; c < 64; n++) if (isP(n)) { if (c < 8) H[c] = frac(Math.pow(n, 1 / 2)); K[c++] = frac(Math.pow(n, 1 / 3)); }
    var words = [], len = bytes.length * 8;
    bytes += '\x80';
    while (bytes.length % 64 !== 56) bytes += '\x00';
    for (i = 0; i < bytes.length; i++) words[i >> 2] |= bytes.charCodeAt(i) << ((3 - i) % 4) * 8;
    words.push((len / 4294967296) | 0, len | 0);
    var rot = function (v, s) { return (v >>> s) | (v << (32 - s)); };
    for (j = 0; j < words.length; j += 16) {
      var w = words.slice(j, j + 16), a = H.slice(0);
      for (i = 0; i < 64; i++) {
        if (i >= 16) {
          var w15 = w[i - 15], w2 = w[i - 2];
          w[i] = (w[i - 16] + (rot(w15, 7) ^ rot(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rot(w2, 17) ^ rot(w2, 19) ^ (w2 >>> 10))) | 0;
        }
        var e = a[4], t1 = a[7] + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + ((e & a[5]) ^ (~e & a[6])) + K[i] + w[i];
        var x = a[0], t2 = (rot(x, 2) ^ rot(x, 13) ^ rot(x, 22)) + ((x & a[1]) ^ (x & a[2]) ^ (a[1] & a[2]));
        a = [(t1 + t2) | 0].concat(a.slice(0, 7));
        a[4] = (a[4] + t1) | 0;
      }
      for (i = 0; i < 8; i++) H[i] = (H[i] + a[i]) | 0;
    }
    return H.map(function (v) { return ('00000000' + (v >>> 0).toString(16)).slice(-8); }).join('');
  }
})();
