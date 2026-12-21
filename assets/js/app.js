/* TEX · Concepto web 2027 — comportamiento común */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const eur = n => n.toFixed(2).replace('.', ',') + ' €';
  const byId = id => TEX.products.find(p => p.id === id);
  const params = new URLSearchParams(location.search);
  const FREE_SHIP = 40;
  /* Showcase: sin precios en toda la web (la navegación de compra se mantiene) */
  const SHOW_PRICES = false;

  /* Imágenes: -m (640 px) y -l (1225 px); las panorámicas, según TEX.wide */
  const src = (slug, size = 'm') => `assets/img/${slug}-${size}.jpg`;
  const srcset = slug => { const [m, l] = (TEX.wide || {})[slug] || [640, 1225]; return `${src(slug)} ${m}w, ${src(slug, 'l')} ${l}w`; };
  /* Etiqueta «IA» en las fotos con elementos generados por IA.
     tag: 'main' | 'alt' para las parejas que cambian al pasar el ratón */
  const isAI = slug => (TEX.ai || []).includes(slug);
  const aiTag = (slug, tag) => isAI(slug) ? `<span class="ai-tag${tag ? ' ai-tag--' + tag : ''}">IA</span>` : '';
  const img = (slug, { sizes = '50vw', eager = false, alt = '', tag = '' } = {}) =>
    `${aiTag(slug, tag)}<img src="${src(slug)}" srcset="${srcset(slug)}" sizes="${sizes}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  /* Dos fotos que se alternan al pasar el ratón (tarjetas y looks) */
  const pair = (a, b, opts = {}) => b
    ? img(a, { ...opts, tag: 'main' }) + img(b, { ...opts, alt: '', tag: 'alt' })
    : img(a, opts);

  const I = {
    search: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.1A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    burger: '<svg viewBox="0 0 24 24"><path d="M3 8h18M3 16h18"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
    store: '<svg viewBox="0 0 24 24"><path d="M3 9 5 4h14l2 5M4 9v11h16V9M3 9h18M9 20v-6h6v6"/></svg>',
    ret: '<svg viewBox="0 0 24 24"><path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="m8 5-4 4 4 4"/></svg>',
    g2: '<svg viewBox="0 0 18 18"><rect x="1" y="1" width="7" height="16"/><rect x="10" y="1" width="7" height="16"/></svg>',
    g4: '<svg viewBox="0 0 18 18"><rect x="1" y="1" width="3" height="16"/><rect x="5.5" y="1" width="3" height="16"/><rect x="10" y="1" width="3" height="16"/><rect x="14.5" y="1" width="3" height="16"/></svg>'
  };
  const logo = (cls = '') => `<svg class="${cls}" viewBox="224 350 673 386" role="img" aria-label="TEX"><path fill="currentColor" fill-rule="evenodd" d="${TEX.logo}"/></svg>`;

  /* ---------- Cabecera, menú, paneles, pie ---------- */
  const page = document.body.dataset.page;
  const cur = page === 'category' ? params.get('c') : page;
  const navMain = [['mujer', 'Mujer'], ['hombre', 'Hombre'], ['infantil', 'Infantil'], ['bebe', 'Bebé']];
  const navSub = [['looks.html', 'Looks', 'looks'], ['campanas.html', 'Campañas', 'campaigns']];

  document.body.insertAdjacentHTML('afterbegin', `
    <a class="sr" href="#main">Saltar al contenido</a>
    <div class="topbar"><span class="topbar__extra">${SHOW_PRICES ? `Envío gratis desde ${FREE_SHIP} €` : 'Devolución gratuita en 30 días'} · </span>Recogida gratis en tu Carrefour</div>
    <header class="header"><div class="header__in">
      <nav class="nav" aria-label="Principal">
        ${navMain.map(([k, n]) => `<a href="categoria.html?c=${k}"${cur === k ? ' aria-current="page"' : ''}>${n}</a>`).join('')}
        <span class="sep hide-md"></span>
        ${navSub.map(([h, n, k]) => `<a class="hide-md" href="${h}"${cur === k || (k === 'campaigns' && page === 'campaign') ? ' aria-current="page"' : ''}>${n}</a>`).join('')}
      </nav>
      <button class="icon burger" aria-label="Abrir menú" data-menu>${I.burger}</button>
      <a class="logo" href="index.html" aria-label="TEX, inicio">${logo()}</a>
      <div class="tools">
        <button class="icon" aria-label="Buscar" data-search>${I.search}</button>
        <a class="icon hide-sm" href="#" aria-label="Mi cuenta">${I.user}</a>
        <a class="icon hide-sm" href="#" aria-label="Favoritos">${I.heart}</a>
        <button class="icon" aria-label="Cesta" data-cart>${I.bag}<span class="bag-count"></span></button>
      </div>
    </div></header>
    <div class="menu" id="menu" aria-hidden="true">
      <div class="menu__top"><a class="logo" href="index.html">${logo()}</a><button class="icon" aria-label="Cerrar menú" data-menu-close>${I.close}</button></div>
      <nav class="menu__main">${navMain.map(([k, n]) => `<a href="categoria.html?c=${k}">${n}</a>`).join('')}</nav>
      <nav class="menu__sub">${navSub.map(([h, n]) => `<a class="label" href="${h}">${n}</a>`).join('')}<a class="label" href="#">Mi cuenta</a></nav>
      <p class="menu__foot">TEX, la marca de moda de Carrefour</p>
    </div>
    <div class="search" id="search" aria-hidden="true">
      <div class="search__bar">${I.search.replace('<svg', '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4"')}
        <input type="search" placeholder="Buscar en TEX" aria-label="Buscar en TEX">
        <button class="icon" aria-label="Cerrar búsqueda" data-search-close>${I.close}</button></div>
      <div class="search__res"></div>
    </div>
    <div class="scrim" data-close></div>
    <aside class="panel" id="panel" tabindex="-1" aria-hidden="true" role="dialog" aria-modal="true">
      <div class="panel__bar"><span class="label" id="panel-title"></span><button class="icon" aria-label="Cerrar" data-close>${I.close}</button></div>
      <div class="panel__body"></div>
    </aside>
    <aside class="panel panel--cart" id="cart" tabindex="-1" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Cesta">
      <div class="panel__bar"><span class="label">Cesta</span><button class="icon" aria-label="Cerrar" data-close>${I.close}</button></div>
      <div class="panel__body"></div><div class="cart__foot"></div>
    </aside>
    <div class="toast" role="status" aria-live="polite"></div>`);

  document.body.insertAdjacentHTML('beforeend', `
    <footer class="footer">
      <div class="footer__cols">
        <div class="footer__news"><a class="logo" href="index.html">${logo()}</a>
          <p class="muted">Novedades, campañas y ofertas de TEX, primero en tu correo.</p>
          <form onsubmit="event.preventDefault();this.querySelector('button').textContent='Gracias'"><input type="email" placeholder="Tu email" aria-label="Tu email" required><button>Suscribirme</button></form></div>
        <div><h4>Comprar</h4><ul>${navMain.map(([k, n]) => `<li><a href="categoria.html?c=${k}">${n}</a></li>`).join('')}<li><a href="looks.html">Looks</a></li><li><a href="campanas.html">Campañas</a></li></ul></div>
        <div><h4>Ayuda</h4><ul><li><a href="#">Envíos</a></li><li><a href="#">Cambios y devoluciones</a></li><li><a href="#">Guía de tallas</a></li><li><a href="#">Recogida en tienda</a></li></ul></div>
        <div><h4>TEX</h4><ul><li><a href="#">Quiénes somos</a></li><li><a href="#">Compromiso responsable</a></li><li><a href="#">Tiendas</a></li><li><a href="#">Contacto</a></li></ul></div>
      </div>
      <div class="footer__bottom"><span class="by"><img src="assets/logo/carrefour.svg" alt="Carrefour">TEX es la marca de moda de Carrefour</span><span>Concepto web TEX 2027</span></div>
    </footer>`);

  /* Cabecera transparente sobre hero */
  if (document.body.classList.contains('over')) {
    const onScroll = () => document.body.classList.toggle('scrolled', scrollY > 40);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ---------- Tarjeta de producto ---------- */
  const priceHTML = p => !SHOW_PRICES ? '' : `<span class="price${p.oldPrice ? ' sale' : ''}"><span>${eur(p.price)}</span>${p.oldPrice ? `<s>${eur(p.oldPrice)}</s>` : ''}</span>`;
  /* Etiqueta de la tarjeta, una sola: Top ventas manda sobre Nuevo y descuento */
  const tags = p => {
    const t = p.top ? '<span class="card__tag card__tag--top">Top ventas</span>'
      : p.isNew ? '<span class="card__tag">Nuevo</span>'
      : p.oldPrice && SHOW_PRICES ? `<span class="card__tag card__tag--sale">-${Math.round(100 - p.price / p.oldPrice * 100)}%</span>` : '';
    return t ? `<span class="card__tags">${t}</span>` : '';
  };
  const card = (p, sizes = '(max-width: 900px) 50vw, 25vw') => `
    <article class="card" data-product="${p.id}" tabindex="0" aria-label="${esc(p.name)}${SHOW_PRICES ? ', ' + eur(p.price) : ''}">
      <div class="card__ph">
        ${tags(p)}
        ${pair(p.imgs[0], p.imgs[1], { sizes, alt: p.name })}
        <button class="card__add" aria-label="Ver tallas de ${esc(p.name)}" data-product="${p.id}">${I.plus}</button>
      </div>
      <div class="card__info"><span class="card__name">${esc(p.name)}</span>${priceHTML(p)}</div>
    </article>`;
  const lookTile = (l, sizes = '(max-width: 900px) 50vw, 25vw') =>
    `<button class="look" data-look="${l.id}" aria-label="Look ${l.num}, ${l.group}">${l.tag ? `<span class="card__tags"><span class="card__tag">${l.tag}</span></span>` : ''}${pair(l.imgs[0], l.imgs[1], { sizes })}<span class="tile-label"><span class="label">Look ${l.num}</span><small>${l.group}</small></span></button>`;
  const editTile = (slug, href, caption = '') => `<a class="edit" href="${href || '#'}">${img(slug, { sizes: '(max-width: 900px) 100vw, 50vw' })}${caption}</a>`;
  /* Pie de las fotos que llevan a Looks desde una categoría */
  const looksHref = c => 'looks.html' + (c.looks && c.looks.group ? '?g=' + encodeURIComponent(c.looks.group) : '');
  const looksCaption = c => `<span class="overlay overlay--tile"><span class="label">Looks ${c.name}</span><span class="tile-title">${c.looks ? c.looks.line : 'Outfits completos para inspirarte'}</span><span class="link">Ver looks</span></span>`;

  /* Rellenos declarativos en HTML: data-products="id,id" y data-looks="id,id" */
  $$('[data-products]').forEach(el => { el.innerHTML = el.dataset.products.split(',').map(id => byId(id.trim())).filter(Boolean).map(p => card(p)).join(''); });
  $$('[data-looks]').forEach(el => {
    el.innerHTML = el.dataset.looks.split(',').map(id => TEX.looks.find(l => l.id === id.trim())).filter(Boolean).map(l => lookTile(l)).join('');
  });

  /* ---------- Páginas generadas ---------- */
  const main = $('#main');

  if (page === 'category') {
    const key = TEX.categories[params.get('c')] ? params.get('c') : 'mujer';
    const c = TEX.categories[key];
    const list = TEX.products.filter(p => p.cat === key);
    const types = [...new Set(list.map(p => p.type))];
    document.title = `${c.name} · TEX`;
    main.innerHTML = `
      <section class="split split--hero split--cat keep${c.banner ? ' split--wide split--pano' : ''}">
        ${c.banner ? `<div class="ph">${img(c.banner, { sizes: '100vw', eager: true })}</div>`
          : c.hero.map((s, i) => `<div class="ph">${img(s, { sizes: '50vw', eager: i === 0 })}</div>`).join('')}
        <div class="overlay"><h1 class="display">${c.name}</h1></div>
      </section>
      <div class="plp-head">
        <div class="crumbs"><a href="index.html">TEX</a><span>/</span><span>${c.name}</span></div>
        <div class="plp-head__row">
          <div class="chips" role="group" aria-label="Filtrar">${['Todo', ...types].map((t, i) => `<button class="chip" aria-pressed="${i === 0}" data-type="${t}">${t}</button>`).join('')}</div>
          <div style="display:flex;align-items:center;gap:14px"><span class="muted count" style="font-size:13px"></span>
            <div class="view" role="group" aria-label="Vista"><button aria-label="Vista grande" data-cols="2" aria-pressed="false">${I.g2}</button><button aria-label="Vista pequeña" data-cols="4" aria-pressed="true">${I.g4}</button></div></div>
        </div>
      </div>
      <div class="grid" id="plp"></div><div id="plp-after"></div>`;
    const grid = $('#plp');
    const draw = type => {
      const items = list.filter(p => type === 'Todo' || p.type === type);
      const cols = grid.classList.contains('cols-2') ? 2 : 4;
      const sizes = cols === 2 ? '(max-width: 900px) 100vw, 50vw' : '(max-width: 900px) 50vw, 25vw';
      let html = ''; let e = 0;
      const withEdit = type === 'Todo' && items.length >= 4;
      items.forEach((p, i) => {
        // Una foto editorial (2x2) por cada bloque de 4 productos, alternando lado
        if (withEdit && c.editorial[e] && i % 4 === (e % 2 ? 0 : 2) && items.length - (i - i % 4) >= 4) html += editTile(c.editorial[e++], looksHref(c), looksCaption(c));
        html += card(p, sizes);
      });
      grid.innerHTML = html;
      const after = $('#plp-after');
      after.innerHTML = type === 'Todo' && items.length < 4
        ? `<div class="split keep" style="margin-top:32px">${c.editorial.slice(0, 2).map(s => `<a class="ph" href="${looksHref(c)}">${img(s, { sizes: '50vw' })}${looksCaption(c)}</a>`).join('')}</div>` : '';
      $('.count').textContent = `${items.length} ${items.length === 1 ? 'artículo' : 'artículos'}`;
    };
    $$('.chip').forEach(b => b.onclick = () => { $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(b.dataset.type); });
    $$('.view button').forEach(b => b.onclick = () => {
      $$('.view button').forEach(x => x.setAttribute('aria-pressed', x === b));
      grid.classList.toggle('cols-2', b.dataset.cols === '2'); draw($('.chip[aria-pressed="true"]').dataset.type);
    });
    draw('Todo');
  }

  if (page === 'looks') {
    const groups = ['Todos', ...new Set(TEX.looks.map(l => l.group))];
    const grid = $('#looks');
    const draw = g => {
      grid.innerHTML = TEX.looks.filter(l => g === 'Todos' || l.group === g).map(l => lookTile(l)).join('');
    };
    const start = groups.includes(params.get('g')) ? params.get('g') : 'Todos';
    $('#look-filter').innerHTML = groups.map(g => `<button class="chip" aria-pressed="${g === start}" data-g="${g}">${g}</button>`).join('');
    $$('#look-filter .chip').forEach(b => b.onclick = () => { $$('#look-filter .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(b.dataset.g); });
    draw(start);
  }

  if (page === 'campaigns') {
    main.innerHTML = `<div class="plp-head"><div class="crumbs"><a href="index.html">TEX</a><span>/</span><span>Campañas</span></div><h1 hidden>Campañas</h1></div>` +
      TEX.campaigns.flatMap(c => [c, ...(TEX.campaignLinks || []).filter(l => l.after === c.id)]).map((c, i) => {
        const href = c.href || `campana.html?c=${c.id}`;
        return `
      <section class="split keep${c.banner ? ' split--wide' : ''}" style="margin-bottom:4px">
        ${(c.banner ? [c.banner] : c.hero).map(s => `<a class="ph" href="${href}">${img(s, { sizes: c.banner ? '100vw' : '50vw', eager: i === 0 }).replace('<img ', c.bannerPos ? `<img style="object-position:${c.bannerPos}" ` : '<img ')}</a>`).join('')}
        <div class="overlay${c.textSide ? ' overlay--' + c.textSide : ''}"><span class="label" style="opacity:.9">${c.kicker}</span><h2 class="display">${c.name}</h2><a class="link" href="${href}">${c.cta || 'Descubrir'}</a></div>
      </section>`;
      }).join('');
  }

  /* Moodboard de campaña (c.mood): collage de concepto, separado de la compra */
  const moodboard = (c) => {
    const m = c.mood, [a, b, w] = m.imgs;
    return `
    <section class="mood">
      <div class="mood__text"><span class="label">${esc(c.kicker)} · ${esc(m.label)}</span><h2>${esc(m.title)}</h2><p>${esc(m.text)}</p></div>
      <figure class="mood__ph mood__ph--a">${img(a, { sizes: '(max-width: 900px) 62vw, 34vw' })}</figure>
      <figure class="mood__ph mood__ph--b">${img(b, { sizes: '(max-width: 900px) 46vw, 24vw' })}</figure>
      <figure class="mood__ph mood__ph--w">${img(w, { sizes: '(max-width: 900px) 100vw, 42vw' })}</figure>
    </section>`;
  };

  if (page === 'campaign') {
    const c = TEX.campaigns.find(x => x.id === params.get('c')) || TEX.campaigns[0];
    document.title = `${c.name} · TEX`;
    const prods = c.products.map(byId).filter(Boolean);
    const others = TEX.campaigns.filter(x => x !== c).slice(0, 4);
    let mosaic = ''; const g = [...c.gallery];
    /* Las fotos panorámicas (TEX.wide) van apaisadas, a la altura de las tarjetas */
    const edit = s => `<div class="edit${TEX.wide[s] ? ' edit--wide' : ''}">${img(s, { sizes: '(max-width: 900px) 100vw, 50vw' })}</div>`;
    prods.forEach((p, i) => {
      if (i % 2 === 0 && g.length) mosaic += edit(g.shift());
      mosaic += card(p);
    });
    g.forEach(s => mosaic += edit(s));
    const looks = (c.looks || []).map(id => TEX.looks.find(l => l.id === id)).filter(Boolean);
    /* Con banner: una foto panorámica; en móvil, una vertical (bannerMobile) */
    const hero = c.banner
      ? `<div class="ph"><picture>${c.bannerMobile ? `<source media="(max-width: 640px)" srcset="${srcset(c.bannerMobile)}" sizes="100vw">` : ''}${img(c.banner, { sizes: '100vw', eager: true, alt: c.name, tag: c.bannerMobile && !isAI(c.bannerMobile) ? 'desk' : '' })}</picture></div>`.replace('<img ', c.bannerPos ? `<img style="object-position:${c.bannerPos}" ` : '<img ')
      : c.hero.map((s, i) => `<div class="ph">${img(s, { sizes: '(max-width: 640px) 100vw, 50vw', eager: i === 0 })}</div>`).join('');
    main.innerHTML = `
      <section class="split split--hero${c.banner ? ' split--wide keep' : ''}${c.banner && !c.bannerMobile ? ' split--pano' : ''}">
        ${hero}
        <div class="overlay${c.textSide ? ' overlay--' + c.textSide : ''}"><span class="label" style="opacity:.9">${c.kicker}</span><h1 class="display">${c.name}</h1></div>
      </section>
      ${c.mood ? `${moodboard(c)}
      <section class="shop"><div class="row-head"><h2 class="label">Comprar la campaña <span class="muted">· ${prods.length} artículos</span></h2>${looks.length === 1 ? `<button class="link" data-look="${looks[0].id}">Ver el look</button>` : ''}</div>
      <div class="mosaic">${mosaic}</div></section>` : `
      <section class="block block--tight"><div class="statement"><p>${c.line}</p><span class="muted" style="font-size:13px">${prods.length} artículos</span></div></section>
      <div class="mosaic">${mosaic}</div>`}
      ${looks.length > 1 ? `<section style="padding-top:clamp(56px, 8vw, 120px)"><div class="row-head"><h2 class="label">Looks de ${c.name.replace(/^Tienda de /, '')}</h2><a class="link" href="looks.html">Ver todos</a></div>
      <div class="rail rail--3">${looks.map(l => lookTile(l, '(max-width: 900px) 62vw, 33vw')).join('')}</div></section>` : ''}
      <section style="padding-top:clamp(56px, 8vw, 120px)"><div class="row-head"><h2 class="label">Más campañas</h2><a class="link" href="campanas.html">Ver todas</a></div>
      <div class="split keep more-camps" style="--n:${others.length}">
        ${others.map(o => `<a class="ph" href="campana.html?c=${o.id}" aria-label="${o.name}">${img(o.hero[0], { sizes: '(max-width: 640px) 50vw, 25vw' })}</a>`).join('')}
      </div></section>`;
  }

  /* ---------- Guía del concepto (Campañas) ----------
     Tarjeta flotante con 3 pasos. El interruptor la pliega a una píldora;
     la preferencia se recuerda en localStorage (tex-guide). */
  if (TEX.guide && (page === 'home' || page === 'campaigns' || page === 'campaign')) {
    const G = TEX.guide, n = G.steps.length;
    let step = 0, on = true;
    try { on = localStorage.getItem('tex-guide') !== 'off'; } catch (e) {}
    document.body.insertAdjacentHTML('beforeend', `
      <aside class="guide" aria-label="Guía del concepto">
        <div class="guide__bar">
          <span class="guide__eyebrow"><span class="guide__full">${esc(G.eyebrow)}</span><span class="guide__short">Guía del concepto</span></span>
          <button class="guide__switch" role="switch" aria-label="Mostrar guía del concepto"><span class="guide__knob"></span></button>
        </div>
        <div class="guide__body" id="guide-body">
          <figure class="guide__ph"></figure>
          <div class="guide__text"><span class="guide__count"></span><h3></h3><p></p></div>
          <div class="guide__nav">
            <span class="guide__dots">${G.steps.map(() => '<i></i>').join('')}</span>
            <button class="guide__prev" type="button">Anterior</button>
            <button class="guide__next" type="button"></button>
          </div>
        </div>
      </aside>`);
    const el = $('.guide'), sw = $('.guide__switch', el);
    const draw = () => {
      const st = G.steps[step];
      $('.guide__ph', el).className = 'guide__ph' + (st.tag ? ' guide__ph--hl' : '');
      const label = st.tag === true ? 'IA' : st.tag;
      $('.guide__ph', el).innerHTML = (label && label !== 'IA' ? `<span class="card__tags"><span class="card__tag">${esc(label)}</span></span>` : '') + img(st.img, { sizes: '360px' });
      if (st.pos) $('.guide__ph img', el).style.objectPosition = st.pos;
      $('.guide__count', el).textContent = `${step + 1} / ${n}`;
      $('h3', el).innerHTML = esc(st.title) + (label ? ` <span class="guide__chip">${esc(label)}</span>` : '');
      $('.guide__text p', el).textContent = st.text;
      $$('.guide__dots i', el).forEach((d, i) => d.classList.toggle('on', i === step));
      $('.guide__prev', el).hidden = step === 0;
      $('.guide__next', el).textContent = step === n - 1 ? 'Entendido' : 'Siguiente';
    };
    const set = v => {
      on = v; el.classList.toggle('open', on); sw.setAttribute('aria-checked', on);
      try { localStorage.setItem('tex-guide', on ? 'on' : 'off'); } catch (e) {}
    };
    sw.onclick = () => { if (!on) step = 0, draw(); set(!on); };
    $('.guide__prev', el).onclick = () => { step = Math.max(0, step - 1); draw(); };
    $('.guide__next', el).onclick = () => { if (step < n - 1) { step++; draw(); } else set(false); };
    draw(); set(on);
    requestAnimationFrame(() => setTimeout(() => el.classList.add('in'), 500));
  }

  /* ---------- Panel: producto y look ---------- */
  const panel = $('#panel'), cartEl = $('#cart'), scrim = $('.scrim');
  let pushed = false;

  const openLayer = el => { el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); scrim.classList.add('open'); document.body.classList.add('lock'); el.focus({ preventScroll: true }); };
  const closeLayers = () => {
    [panel, cartEl].forEach(el => { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); });
    scrim.classList.remove('open'); document.body.classList.remove('lock');
  };

  const renderProduct = p => {
    $('#panel-title').textContent = TEX.categories[p.cat].name;
    const related = TEX.products.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    const fill = related.length < 2 ? TEX.products.filter(x => x.id !== p.id && !related.includes(x)).slice(0, 4 - related.length) : [];
    $('.panel__body', panel).innerHTML = `
      <div class="pdp">
        <div class="pdp__gallery${p.imgs.length < 3 ? ' single' : ''}">${p.imgs.map((s, i) => `<figure>${img(s, { sizes: i === 0 ? '(max-width: 900px) 86vw, 780px' : '(max-width: 900px) 86vw, 390px', eager: i < 2, alt: i === 0 ? p.name : '' })}</figure>`).join('')}</div>
        <div class="pdp__info">
          <div>
            <span class="label muted" style="font-size:11px">TEX${p.top ? ' · <span class="top">Top ventas</span>' : p.isNew ? ' · Nuevo' : ''}</span>
            <h2 class="pdp__name" style="margin:8px 0 12px">${esc(p.name)}</h2>
            ${SHOW_PRICES ? `<div class="pdp__price">${priceHTML(p)}</div><p class="pdp__tax">IVA incluido</p>` : ''}
          </div>
          <div class="pdp__color"><span class="dot" style="background:${p.swatch}"></span>Color: ${esc(p.color)}</div>
          <div>
            <div class="sizes-head"><span>Talla</span><button type="button">Guía de tallas</button></div>
            <div class="sizes" role="group" aria-label="Talla">${p.sizes.map(s => `<button class="size" aria-pressed="${p.sizes.length === 1}" ${(p.soldOut || []).includes(s) ? 'disabled aria-label="' + s + ', agotada"' : ''}>${s}</button>`).join('')}</div>
          </div>
          <div class="pdp__cta"><button class="btn" data-add="${p.id}">${p.sizes.length === 1 ? 'Añadir a la cesta' : 'Selecciona una talla'}</button></div>
          <div class="service">
            <div>${I.truck}${SHOW_PRICES ? `Envío gratis en pedidos desde ${FREE_SHIP} €` : 'Envío a domicilio'}</div>
            <div>${I.store}Recogida gratis en tu Carrefour en 48 h</div>
            <div>${I.ret}Devolución gratuita en 30 días</div>
          </div>
          <div class="acc">
            <details open><summary>Descripción</summary><p>${esc(p.desc)}</p></details>
            <details><summary>Composición y cuidados</summary><p>${esc(p.comp)}</p></details>
            <details><summary>Envíos y devoluciones</summary><p>Entrega a domicilio en 2-4 días laborables. Cambios y devoluciones gratis en cualquier hipermercado Carrefour.</p></details>
          </div>
          <span class="ref">Ref. ${p.ref}</span>
          <span class="label mini-title">Completa el look</span>
          <div class="mini">${[...related, ...fill].map(x => card(x, '180px')).join('')}</div>
        </div>
      </div>`;
    $('.panel__body', panel).scrollTop = 0;
    const btn = $('[data-add]', panel);
    $$('.size', panel).forEach(b => b.onclick = () => {
      $$('.size', panel).forEach(x => x.setAttribute('aria-pressed', x === b));
      btn.textContent = 'Añadir a la cesta';
    });
    btn.onclick = () => {
      const sel = $('.size[aria-pressed="true"]', panel);
      if (!sel) { $('.sizes', panel).animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(0)' }], 240); return; }
      addToCart(p, sel.textContent);
      btn.classList.add('added'); btn.textContent = 'Añadido';
      setTimeout(() => { btn.classList.remove('added'); btn.textContent = 'Añadir a la cesta'; }, 1600);
    };
  };

  const renderLook = l => {
    $('#panel-title').textContent = `Look ${l.num} · ${l.group}`;
    const camp = TEX.campaigns.find(c => (c.looks || []).includes(l.id));
    const prods = l.products ? l.products.map(byId).filter(Boolean) : TEX.products.filter(p => p.cat === l.cat).slice(0, 4);
    $('.panel__body', panel).innerHTML = `
      <div class="pdp">
        <div class="pdp__gallery">${l.imgs.map((s, i) => `<figure style="grid-column:auto;height:auto;aspect-ratio:7/10">${img(s, { sizes: '(max-width: 900px) 86vw, 390px', eager: true })}</figure>`).join('')}</div>
        <div class="pdp__info">
          <div><span class="label muted" style="font-size:11px">${l.season}</span><h2 class="pdp__name" style="margin-top:8px">Look ${l.num}</h2></div>
          <span class="label mini-title">Prendas de la colección</span>
          <div class="mini">${prods.map(x => card(x, '180px')).join('')}</div>
          ${camp ? `<a class="btn btn--ghost" href="campana.html?c=${camp.id}">Ver ${camp.name}</a>` : `<a class="btn btn--ghost" href="categoria.html?c=${l.cat}">Ver ${TEX.categories[l.cat].name}</a>`}
        </div>
      </div>`;
    $('.panel__body', panel).scrollTop = 0;
  };

  const route = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith('producto/')) { const p = byId(h.slice(9)); if (p) { renderProduct(p); openLayer(panel); return; } }
    if (h.startsWith('look/')) { const l = TEX.looks.find(x => x.id === h.slice(5)); if (l) { renderLook(l); openLayer(panel); return; } }
    if (panel.classList.contains('open')) closeLayers();
  };
  const go = hash => {
    if (panel.classList.contains('open')) { history.replaceState(null, '', '#' + hash); route(); return; }
    pushed = true; if (location.hash === '#' + hash) route(); else location.hash = hash;
  };
  const closeAll = () => {
    if (/^#(producto|look)\//.test(location.hash)) {
      if (pushed) history.back(); else { history.replaceState(null, '', location.pathname + location.search); route(); }
      pushed = false;
    }
    closeLayers();
  };
  addEventListener('hashchange', route);

  /* ---------- Cesta ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('tex-cart') || '[]').filter(l => byId(l.id)); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('tex-cart', JSON.stringify(cart)); } catch (e) {} drawCart(); };
  const count = () => cart.reduce((n, l) => n + l.qty, 0);
  const total = () => cart.reduce((n, l) => n + byId(l.id).price * l.qty, 0);

  function drawCart() {
    $$('.bag-count').forEach(el => el.textContent = count() || '');
    const body = $('.panel__body', cartEl), foot = $('.cart__foot', cartEl);
    if (!cart.length) {
      body.innerHTML = `<div class="empty"><p>Tu cesta está vacía.</p><a class="btn btn--ghost" href="categoria.html?c=mujer" style="max-width:260px">Descubrir novedades</a></div>`;
      foot.style.display = 'none'; return;
    }
    const t = total(), left = Math.max(0, FREE_SHIP - t);
    foot.style.display = '';
    body.innerHTML = `<div class="cart">
      ${SHOW_PRICES ? `<div class="ship"><span>${left ? `Te faltan <b>${eur(left)}</b> para el envío gratis` : 'Tu pedido tiene <b>envío gratis</b>'}</span><div class="ship__bar"><i style="width:${Math.min(100, t / FREE_SHIP * 100)}%"></i></div></div>` : ''}
      ${cart.map((l, i) => { const p = byId(l.id); return `
        <div class="line"><div class="line__ph">${img(p.imgs[0], { sizes: '84px' })}</div>
          <div class="line__info"><span>${esc(p.name)}</span><span class="muted">${esc(p.color)} · ${l.size}</span>${priceHTML(p)}
            <div class="qty"><button aria-label="Quitar uno" data-q="${i}" data-d="-1">−</button><span>${l.qty}</span><button aria-label="Añadir uno" data-q="${i}" data-d="1">+</button></div>
            <button class="line__rm" data-rm="${i}">Eliminar</button></div></div>`; }).join('')}
    </div>`;
    foot.innerHTML = `${SHOW_PRICES ? `<div class="cart__total"><span>Total</span><span>${eur(t)}</span></div><span class="muted" style="font-size:12px;margin-top:-8px">IVA incluido. Gastos de envío calculados en el siguiente paso.</span>` : ''}<button class="btn" data-checkout>Tramitar pedido</button>`;
  }
  function addToCart(p, size) {
    const l = cart.find(x => x.id === p.id && x.size === size);
    l ? l.qty++ : cart.push({ id: p.id, size, qty: 1 });
    save(); toast(p, size);
  }
  let tt;
  function toast(p, size) {
    const el = $('.toast');
    el.innerHTML = `<div class="ph">${img(p.imgs[0], { sizes: '56px' })}</div><div><b>Añadido a la cesta</b>${esc(p.name)}<br><span class="muted">Talla ${size}${SHOW_PRICES ? ' · ' + eur(p.price) : ''}</span><br><button data-open-cart>Ver cesta (${count()})</button></div>`;
    el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 3200);
  }

  /* ---------- Búsqueda ---------- */
  const search = $('#search'), input = $('input', search);
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const drawSearch = () => {
    const q = norm(input.value.trim());
    const res = q ? TEX.products.filter(p => norm(`${p.name} ${p.color} ${p.type} ${TEX.categories[p.cat].name}`).includes(q)) : TEX.products.filter(p => p.isNew).slice(0, 6);
    $('.search__res', search).innerHTML = `<p class="label muted" style="margin-bottom:16px">${q ? `${res.length} resultados` : 'Novedades'}</p><div class="grid">${res.map(p => card(p, '(max-width: 900px) 50vw, 16vw')).join('')}</div>`;
  };
  input.addEventListener('input', drawSearch);
  const closeSearch = () => { search.classList.remove('open'); search.setAttribute('aria-hidden', 'true'); };

  /* ---------- Eventos globales ---------- */
  document.addEventListener('click', e => {
    const t = e.target;
    const prod = t.closest('[data-product]');
    if (prod) { e.preventDefault(); closeSearch(); go('producto/' + prod.dataset.product); return; }
    const look = t.closest('[data-look]');
    if (look) { e.preventDefault(); go('look/' + look.dataset.look); return; }
    if (t.closest('[data-close]')) { closeAll(); return; }
    if (t.closest('[data-cart]') || t.closest('[data-open-cart]')) { $('.toast').classList.remove('show'); closeAll(); drawCart(); openLayer(cartEl); return; }
    if (t.closest('[data-menu]')) { $('#menu').classList.add('open'); $('#menu').setAttribute('aria-hidden', 'false'); return; }
    if (t.closest('[data-menu-close]')) { $('#menu').classList.remove('open'); $('#menu').setAttribute('aria-hidden', 'true'); return; }
    if (t.closest('[data-search]')) { search.classList.add('open'); search.setAttribute('aria-hidden', 'false'); drawSearch(); setTimeout(() => input.focus(), 80); return; }
    if (t.closest('[data-search-close]')) { closeSearch(); return; }
    const q = t.closest('[data-q]');
    if (q) { const l = cart[+q.dataset.q]; l.qty += +q.dataset.d; if (l.qty < 1) cart.splice(+q.dataset.q, 1); save(); return; }
    const rm = t.closest('[data-rm]');
    if (rm) { cart.splice(+rm.dataset.rm, 1); save(); return; }
    if (t.closest('[data-checkout]')) { t.closest('[data-checkout]').textContent = 'Checkout no incluido en el concepto'; return; }
    if (t.closest('a[href="#"]')) e.preventDefault();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeSearch(); $('#menu').classList.remove('open'); closeAll(); }
    if (e.key === 'Enter' && e.target.matches('.card')) e.target.click();
  });

  drawCart();
  route();
})();
