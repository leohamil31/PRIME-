(function () {
  var intro = document.getElementById('intro');
  var t;
  function end() { clearTimeout(t); document.body.classList.remove('lock'); if (intro) intro.classList.add('gone'); }
  var seen = false;
  try { seen = sessionStorage.getItem('pd-intro') === '1'; sessionStorage.setItem('pd-intro', '1'); } catch (e) {}
  if (seen) end(); else t = setTimeout(end, 3000);
  var skip = document.getElementById('skip'); if (skip) skip.addEventListener('click', end);

  var ORDER = [];
  document.querySelectorAll('[data-opt]').forEach(function (b) { ORDER.push(b.getAttribute('data-opt')); });
  var state = { svcs: ['Lavagem detalhada'], car: 'Hatch' };

  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function update(animate) {
    var chosen = ORDER.filter(function (l) { return state.svcs.indexOf(l) >= 0; });
    document.querySelectorAll('[data-opt]').forEach(function (b) { var on = chosen.indexOf(b.getAttribute('data-opt')) >= 0; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    var slots = document.getElementById('slots');
    if (slots) {
      var html = '';
      for (var i = 0; i < 3; i++) {
        if (chosen[i]) html += '<div class="slot" style="display: flex; align-items: center; gap: 14px; min-height: 56px; padding: 0 16px; background: rgba(214,38,49,.14); border-left: 3px solid #D62631' + (animate === chosen[i] ? '' : '; animation: none') + '"><span class="disp" style="font-size: 22px; color: #E8343F">0' + (i + 1) + '</span><span style="flex: 1; font-size: 15px; font-weight: 700">' + esc(chosen[i]) + '</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8343F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg></div>';
        else html += '<div style="display: flex; align-items: center; gap: 14px; min-height: 56px; padding: 0 16px; border: 1px dashed rgba(242,240,236,.22); color: rgba(242,240,236,.4); font-size: 14px; font-weight: 600"><span style="font-size: 20px; font-weight: 300">+</span>Adicionar serviço</div>';
      }
      slots.innerHTML = html;
    }
    var nome = val('f-nome'), bairro = val('f-bairro');
    var svcTxt = chosen.length === 3 ? 'Pacote completo (lavagem, higienização e faróis)' : (chosen.length ? chosen.join(' + ') : 'um serviço');
    var msg = 'Olá, Prime Detail! Quero agendar: ' + svcTxt + ' para ' + state.car + '.' + (nome ? ' Meu nome é ' + nome + '.' : '') + (bairro ? ' Local: ' + bairro + '.' : '');
    document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = 'https://wa.me/5541991198463?text=' + encodeURIComponent(msg); });
    var done = (chosen.length ? 1 : 0) + 1 + (nome ? 1 : 0) + (bairro ? 1 : 0);
    var bar = document.getElementById('progbar'); if (bar) bar.style.width = (done * 25) + '%';
    var pl = document.getElementById('proglabel'); if (pl) pl.textContent = done === 4 ? 'PRONTO PARA ENVIAR' : done + ' DE 4';
    var r = document.getElementById('resumo'); if (r) r.textContent = (chosen.length ? chosen.length + (chosen.length > 1 ? ' serviços' : ' serviço') : 'Nenhum serviço') + ' · ' + state.car + ' · resposta rápida pelo WhatsApp';
  }
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-opt]');
    if (o) { var l = o.getAttribute('data-opt'), i = state.svcs.indexOf(l); if (i >= 0) state.svcs.splice(i, 1); else state.svcs.push(l); update(i >= 0 ? null : l); return; }
    var a = e.target.closest('[data-add]');
    if (a) { var v = a.getAttribute('data-add'); if (state.svcs.indexOf(v) < 0) { state.svcs.push(v); update(v); } return; }
    var c = e.target.closest('[data-chip]');
    if (c) { state.car = c.getAttribute('data-val'); document.querySelectorAll('[data-chip="car"]').forEach(function (x) { var on = x === c; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }); update(); }
  });
  ['f-nome', 'f-bairro'].forEach(function (id) { var f = document.getElementById(id); if (f) f.addEventListener('input', function () { update(); }); });
  update();

  var send = document.getElementById('sendb');
  if (send) send.addEventListener('click', function () {
    var lab = send.querySelector('[data-sendlabel]');
    send.classList.add('done'); if (lab) lab.textContent = 'Abrindo o WhatsApp…';
    setTimeout(function () { send.classList.remove('done'); if (lab) lab.textContent = 'Enviar pelo WhatsApp'; }, 3200);
  });
  var copy = document.getElementById('copyb');
  if (copy) copy.addEventListener('click', function () {
    try { navigator.clipboard.writeText('41991198463').catch(function () {}); } catch (e) {}
    copy.classList.add('done'); copy.textContent = 'Copiado ✓';
    setTimeout(function () { copy.classList.remove('done'); copy.textContent = 'Copiar'; }, 2000);
  });

  (function fx() {
    var root = document.documentElement; root.classList.add('fxjs');
    var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var all = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
    if (rm || !('IntersectionObserver' in window)) { all('.rv').forEach(function (e) { e.classList.add('in'); }); all('.fan').forEach(function (f) { f.classList.add('open'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    all('.rv').forEach(function (e) { io.observe(e); });
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&';
    var dio = new IntersectionObserver(function (es) { es.forEach(function (e) {
      if (!e.isIntersecting) return; dio.unobserve(e.target);
      var el = e.target, fin = el.getAttribute('data-text') || el.textContent; el.setAttribute('data-text', fin);
      var f = 0, total = 16;
      (function tick() { f++; el.textContent = fin.split('').map(function (c, i) { return (c === ' ' || i < fin.length * f / total) ? c : chars[Math.floor(Math.random() * chars.length)]; }).join(''); if (f < total) setTimeout(tick, 35); else el.textContent = fin; })();
    }); }, { threshold: 0.6 });
    all('.decode').forEach(function (el) { dio.observe(el); });
    var fio = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('open', e.isIntersecting); if (!e.isIntersecting) all('.fc.act').forEach(function (c) { c.classList.remove('act'); }); }); }, { threshold: 0.45 });
    all('.fan').forEach(function (f) {
      fio.observe(f);
      f.addEventListener('click', function (e) { var c = e.target.closest('.fc'); if (!c) return; var was = c.classList.contains('act'); all('.fc.act').forEach(function (x) { x.classList.remove('act'); }); if (!was) c.classList.add('act'); });
    });
    var panels = all('.panel'), ticking = false;
    var upd = function () { ticking = false; var vh = window.innerHeight; panels.forEach(function (p) { var t = p.getBoundingClientRect().top; var v = 1 - Math.max(0, Math.min(1, t / (vh * 0.85))); p.style.setProperty('--p', v.toFixed(3)); }); };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    window.addEventListener('resize', upd); upd();
    if (window.matchMedia && matchMedia('(pointer: fine)').matches) {
      all('.mag').forEach(function (b) {
        b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.2).toFixed(1) + 'px'); b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px'); });
        b.addEventListener('mouseleave', function () { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
      });
    }
  })();
})();
