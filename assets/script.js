(function () {
  var intro = document.getElementById('intro');
  var t;
  function end() { clearTimeout(t); document.body.classList.remove('lock'); if (intro) intro.classList.add('gone'); }
  var seen = false;
  try { seen = sessionStorage.getItem('pd-intro') === '1'; sessionStorage.setItem('pd-intro', '1'); } catch (e) {}
  if (seen) end(); else t = setTimeout(end, 2500);
  var skip = document.getElementById('skip'); if (skip) skip.addEventListener('click', end);

  var IMG = {};
  document.querySelectorAll('[data-opt]').forEach(function (b) { var i = b.querySelector('img'); IMG[b.getAttribute('data-opt')] = i ? i.getAttribute('src') : ''; });
  var ORDER = Object.keys(IMG);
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
        if (chosen[i]) html += '<div class="slot" style="position: relative; aspect-ratio: 3 / 4; overflow: hidden; border: 2px solid #D62631' + (animate === chosen[i] ? '' : '; animation: none') + '"><img src="' + esc(IMG[chosen[i]]) + '" alt="" style="width: 100%; height: 100%; object-fit: cover; display: block"><span style="position: absolute; left: 0; right: 0; bottom: 0; padding: 18px 8px 8px; background: linear-gradient(0deg, rgba(0,0,0,.85), transparent); font-size: 11px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase">' + esc(chosen[i]) + '</span></div>';
        else html += '<div style="aspect-ratio: 3 / 4; border: 2px dashed rgba(242,240,236,.22); display: flex; align-items: center; justify-content: center; color: rgba(242,240,236,.35); font-size: 28px; font-weight: 300">+</div>';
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

  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!rm) {
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&';
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        var el = e.target, fin = el.getAttribute('data-text') || el.textContent; el.setAttribute('data-text', fin);
        var f = 0, total = 16;
        (function tick() { f++; el.textContent = fin.split('').map(function (c, i) { return (c === ' ' || i < fin.length * f / total) ? c : chars[Math.floor(Math.random() * chars.length)]; }).join(''); if (f < total) setTimeout(tick, 35); else el.textContent = fin; })();
      }); }, { threshold: 0.6 });
      document.querySelectorAll('.decode').forEach(function (el) { io.observe(el); });
    }
    if (window.matchMedia && matchMedia('(pointer: fine)').matches) {
      document.querySelectorAll('.mag').forEach(function (b) {
        b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.2).toFixed(1) + 'px'); b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px'); });
        b.addEventListener('mouseleave', function () { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
      });
    }
  }
  if (!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()')) && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('rvjs');
    var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io2.unobserve(e.target); } }); }, { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(function (el) { io2.observe(el); });
  }
})();
