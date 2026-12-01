/* Forest Grand Timber Advisor: scripted engine shared by the advisor page and the floating
   "Ask AI" widget. Each chat root needs: [data-log] [data-chips] [data-form] [data-input] [data-restart].
   The live version swaps the scripted replies for an AI model grounded on the same catalogue. */
(function () {
  var A = null, P = {};
  function data() {
    if (A) return A;
    var el = document.getElementById('fg-adv');
    A = el ? JSON.parse(el.textContent) : {};
    (window.FG && FG.products ? FG.products() : []).forEach(function (p) { P[p.slug] = p; });
    return A;
  }
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }

  window.FGAdvisor = function (root) {
    if (!root || root.__fgAdvisor) return;
    root.__fgAdvisor = true;
    var A = data();
    var log = root.querySelector('[data-log]'), chips = root.querySelector('[data-chips]');
    var form = root.querySelector('[data-form]'), input = root.querySelector('[data-input]');
    var st = {}, lastRec = [];

    function scroll() { log.scrollTop = log.scrollHeight; }
    function user(text) { var m = document.createElement('div'); m.className = 'msg user'; m.textContent = text; log.appendChild(m); scroll(); }
    function bot(html, delay) {
      return new Promise(function (res) {
        var ty = document.createElement('div'); ty.className = 'msg bot typing'; ty.innerHTML = '<i></i><i></i><i></i>'; log.appendChild(ty); scroll();
        setTimeout(function () { ty.remove(); var m = document.createElement('div'); m.className = 'msg bot'; m.innerHTML = html; log.appendChild(m); scroll(); res(m); }, delay || 650 + Math.min(900, html.length * 4));
      });
    }
    function setChips(list, onPick) {
      chips.innerHTML = '';
      list.forEach(function (o) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = o.l;
        b.addEventListener('click', function () { chips.innerHTML = ''; user(o.l); onPick(o); }); chips.appendChild(b);
      });
    }
    function recCard(slug) {
      var p = P[slug]; if (!p) return '';
      return '<div class="rec"><img src="' + esc(p.img) + '" alt=""><div><b>' + esc(p.name) + '</b><div class="why">' + esc(A.why[slug] || p.short) + '</div>' +
        '<div class="row" style="gap:6px"><button class="btn btn-primary btn-sm" type="button" data-add="' + slug + '" data-qty="1" data-source="advisor">' + esc(A.addQuote) + '</button>' +
        '<a class="btn btn-ghost btn-sm" href="' + A.productHref + slug + '/">' + esc(A.details) + '</a></div></div></div>';
    }
    function start() {
      log.innerHTML = ''; st = {}; lastRec = [];
      bot(esc(A.hello), 450).then(function () { setChips(A.projects, pickProject); });
    }
    function pickProject(o) { st.project = o; bot(esc(A.askSetting[o.k])).then(function () { setChips(A.settings[o.k], pickSetting); }); }
    function pickSetting(o) { st.setting = o; bot(esc(A.askPriority)).then(function () { setChips(A.priorities, pickPriority); }); }
    function pickPriority(o) { st.priority = o; bot(esc(A.askVolume)).then(function () { setChips(A.volumes, pickVolume); }); }
    function pickVolume(o) {
      st.volume = o;
      bot(esc(A.volReply[o.k])).then(function () {
        lastRec = A.recMap[st.project.k + ':' + st.setting.k + ':' + st.priority.k] || [];
        return bot('<p>' + esc(A.recIntro) + '</p>' + lastRec.map(recCard).join('') + '<p style="margin-top:10px">' + esc(A.recOutro) + '</p>', 1300);
      }).then(actions);
    }
    function actions() { setChips([{ k: 'add', l: A.addAll }, { k: 'wa', l: A.handover }, { k: 'quote', l: A.openQuote }, { k: 'restart', l: A.restart }], doAction); }
    function summary() {
      var lines = lastRec.map(function (s) { return '• ' + (P[s] ? P[s].name : s); });
      return A.waHead + '\n' + A.lblProject + ': ' + (st.project ? st.project.l : '') + (st.setting ? ' · ' + st.setting.l : '') +
        '\n' + A.lblPriority + ': ' + (st.priority ? st.priority.l : '') + '\n' + A.lblVolume + ': ' + (st.volume ? st.volume.l : '') +
        '\n' + A.lblProducts + ':\n' + lines.join('\n');
    }
    function doAction(o) {
      if (o.k === 'add') {
        var note = [st.project && st.project.l, st.setting && st.setting.l].filter(Boolean).join(' · ');
        lastRec.forEach(function (s) { var it = FG.cart.all(); if (!it.find(function (x) { return x.slug === s; })) { it.push({ slug: s, qty: st.volume && st.volume.k === 'small' ? 10 : 40, unit: 'm3', note: note, source: 'advisor' }); FG.cart.save(it); } });
        FG.toast(FG.S.added, FG.S.quoteHref, FG.S.viewQuote);
        bot(esc(A.addedAll)).then(actions);
      } else if (o.k === 'wa') {
        var text = summary();
        FG.saveRequest({ source: 'advisor', via: 'wa', items: lastRec.map(function (s) { return { slug: s, name: P[s] ? P[s].name : s, qty: 0, note: '' }; }), total: 0,
          project: st.project && st.project.l, setting: st.setting && st.setting.l, priority: st.priority && st.priority.l, volume: st.volume && st.volume.l, buyer: '', name: '', phone: '', pref: 'WhatsApp', text: text });
        bot(esc(A.handoverMsg)).then(function () { window.open(FG.waLink(text), '_blank'); actions(); });
      } else if (o.k === 'quote') { location.href = A.quoteHref; }
      else start();
    }
    var rs = root.querySelector('[data-restart]'); if (rs) rs.addEventListener('click', start);
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var q = input.value.trim(); if (!q) return; input.value = ''; user(q); chips.innerHTML = '';
      var lq = q.toLowerCase();
      var hit = A.faq.find(function (f) { return f.keys.some(function (k) { return lq.indexOf(k) > -1; }); });
      if (hit) {
        if (hit.rec.length) lastRec = hit.rec;
        bot(esc(hit.a) + (hit.rec.length ? hit.rec.map(recCard).join('') : ''), 1100).then(function () { hit.rec.length ? actions() : setChips(A.projects, pickProject); });
      } else bot(esc(A.fallback)).then(function () { setChips(A.projects, pickProject); });
    });
    start();
    root.__ask = function (q) { input.value = q; form.requestSubmit(); };
  };

  /* Floating "Ask AI" widget */
  var panel = document.querySelector('[data-ai-panel]');
  if (panel) {
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-ai-open]')) {
        var open = !panel.classList.contains('open');
        panel.classList.toggle('open', open); document.body.classList.toggle('ai-open', open);
        document.querySelector('[data-ai-open]').setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) { window.FGAdvisor(panel); setTimeout(function () { var i = panel.querySelector('[data-input]'); if (i && window.innerWidth > 700) i.focus(); }, 300); }
      }
      if (e.target.closest('[data-ai-close]')) { panel.classList.remove('open'); document.body.classList.remove('ai-open'); document.querySelector('[data-ai-open]').setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { panel.classList.remove('open'); document.body.classList.remove('ai-open'); } });
  }
  var pageChat = document.querySelector('[data-advisor-page]');
  if (pageChat) {
    window.FGAdvisor(pageChat);
    var pre = new URLSearchParams(location.search).get('q');
    if (pre) setTimeout(function () { pageChat.__ask(pre); }, 1500);
  }
})();
