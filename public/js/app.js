/* Forest Grand Middle East demo: shared client logic.
   Quote cart and submitted requests live in this browser only (localStorage). */
(function () {
  var S = JSON.parse((document.getElementById('fg-strings') || {}).textContent || '{}');
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  var FG = (window.FG = window.FG || {});
  FG.S = S;
  FG.store = store;

  /* ---------- Quote cart ---------- */
  FG.cart = {
    all: function () { return store.get('fg-quote', []); },
    save: function (items) { store.set('fg-quote', items); FG.cart.badge(); document.dispatchEvent(new CustomEvent('fg:cart')); },
    add: function (slug, qty, note, source) {
      var items = FG.cart.all();
      var q = Math.max(1, Number(qty) || 1);
      var ex = items.find(function (i) { return i.slug === slug; });
      if (ex) { ex.qty = Number(ex.qty) + q; if (note) ex.note = note; }
      else items.push({ slug: slug, qty: q, unit: 'm3', note: note || '', source: source || 'catalogue' });
      FG.cart.save(items);
      FG.toast(S.added, S.quoteHref, S.viewQuote);
    },
    remove: function (slug) { FG.cart.save(FG.cart.all().filter(function (i) { return i.slug !== slug; })); },
    setQty: function (slug, qty) { var it = FG.cart.all(); it.forEach(function (i) { if (i.slug === slug) i.qty = Math.max(0, Number(qty) || 0); }); FG.cart.save(it); },
    clear: function () { FG.cart.save([]); },
    badge: function () {
      var n = FG.cart.all().length;
      document.querySelectorAll('[data-cart-count]').forEach(function (b) { b.textContent = n; b.classList.toggle('on', n > 0); });
    },
  };

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]');
    if (!b) return;
    e.preventDefault();
    var qtyEl = b.getAttribute('data-qty-from') ? document.querySelector(b.getAttribute('data-qty-from')) : null;
    FG.cart.add(b.getAttribute('data-add'), qtyEl ? qtyEl.value : b.getAttribute('data-qty') || 1, '', b.getAttribute('data-source') || 'catalogue');
    b.classList.add('added');
  });

  /* ---------- Toast ---------- */
  var toastTimer;
  FG.toast = function (msg, link, linkText) {
    var t = document.querySelector('[data-toast]');
    if (!t) return;
    t.innerHTML = '';
    var s = document.createElement('span'); s.textContent = msg; t.appendChild(s);
    if (link) { var a = document.createElement('a'); a.href = link; a.textContent = linkText; t.appendChild(a); }
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('on'); }, 3200);
  };

  /* ---------- WhatsApp ---------- */
  FG.waLink = function (text) {
    var n = (S.waNumber || '').replace(/\D/g, '');
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text);
  };
  function wireWa() {
    document.querySelectorAll('[data-wa]').forEach(function (a) {
      var extra = a.getAttribute('data-wa-text');
      var text = S.waHello + (extra ? '\n' + S.waAbout + ' ' + extra + '.' : '') + '\n' + location.href.split('?')[0];
      a.setAttribute('href', FG.waLink(text));
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    });
  }

  /* ---------- Drawer ---------- */
  var drawer = document.querySelector('[data-drawer]');
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-drawer-open]')) { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
    if (e.target.closest('[data-drawer-close]')) { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  });

  /* ---------- Brand look switcher (discreet) ----------
     Open with: the small dot at the end of the footer, a long press on the logo,
     or Shift + B. ?look=classic / ?look=uae also works for sharing. */
  var panel = document.querySelector('[data-look-panel]');
  function setLook(l) {
    document.documentElement.setAttribute('data-look', l);
    store.set('fg-look-v', l);
    try { localStorage.setItem('fg-look', l); } catch (e) {}
    document.querySelectorAll('[data-look-set]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-look-set') === l ? 'true' : 'false'); });
  }
  function openPanel() { panel.classList.add('open'); setLook(document.documentElement.getAttribute('data-look') || 'uae'); }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-look-open]')) openPanel();
    if (e.target.closest('[data-look-close]')) panel.classList.remove('open');
    var s = e.target.closest('[data-look-set]'); if (s) setLook(s.getAttribute('data-look-set'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.shiftKey && (e.key === 'B' || e.key === 'b') && !/input|textarea|select/i.test((e.target.tagName || ''))) {
      panel.classList.contains('open') ? panel.classList.remove('open') : openPanel();
    }
  });
  var pressTimer, longPressed = false;
  document.querySelectorAll('[data-lockup]').forEach(function (el) {
    el.addEventListener('pointerdown', function () { longPressed = false; pressTimer = setTimeout(function () { longPressed = true; openPanel(); }, 700); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { el.addEventListener(ev, function () { clearTimeout(pressTimer); }); });
    el.addEventListener('click', function (e) { if (longPressed) { e.preventDefault(); longPressed = false; } });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  });

  /* ---------- Reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });

  /* ---------- Header over hero ---------- */
  var header = document.querySelector('[data-header]');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Motion: parallax, staggered reveals, counting numbers ---------- */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var px = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  if (!reduce && px.length) {
    var ticking = false;
    var run = function () {
      var vh = window.innerHeight;
      px.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var k = parseFloat(el.getAttribute('data-parallax')) || 0.12;
        var off = (r.top + r.height / 2 - vh / 2) * -k;
        el.style.transform = 'translate3d(0,' + off.toFixed(1) + 'px,0) scale(1.12)';
      });
      ticking = false;
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }
  document.querySelectorAll('[data-stagger]').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.classList.add('reveal'); c.style.transitionDelay = (i * 90) + 'ms'; });
  });
  if ('IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return; io2.unobserve(en.target); en.target.classList.add('in');
        var el = en.target, to = el.getAttribute('data-count-to'); if (!to || reduce) return;
        var target = parseFloat(to.replace(/[^\d.]/g, '')), suffix = el.getAttribute('data-suffix') || '', t0 = null;
        var fmt = function (n) { return Math.round(n).toLocaleString('en-US'); };
        var step = function (ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 1600); var e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(target * e) + suffix; if (p < 1) requestAnimationFrame(step); };
        el.textContent = '0' + suffix; requestAnimationFrame(step);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.reveal:not(.in), [data-count-to]').forEach(function (el) { io2.observe(el); });
  }

  /* ---------- Requests (shared by quote, contact, advisor and inbox) ---------- */
  FG.saveRequest = function (req) {
    var all = store.get('fg-requests', []);
    req.id = 'FG-' + String(Date.now()).slice(-6);
    req.createdAt = new Date().toISOString();
    req.lang = S.lang;
    all.unshift(req);
    store.set('fg-requests', all.slice(0, 20));
    return req;
  };
  FG.products = function () { var el = document.getElementById('fg-products'); return el ? JSON.parse(el.textContent) : []; };

  FG.cart.badge();
  wireWa();
  FG.wireWa = wireWa;
})();
