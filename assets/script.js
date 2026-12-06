(function () {
  var intro = document.getElementById('intro');
  var t;
  function end() { clearTimeout(t); document.body.classList.remove('lock'); if (intro) intro.classList.add('gone'); }
  var seen = false;
  try { seen = sessionStorage.getItem('pd-intro') === '1'; sessionStorage.setItem('pd-intro', '1'); } catch (e) {}
  if (seen) end(); else t = setTimeout(end, 2300);
  var skip = document.getElementById('skip'); if (skip) skip.addEventListener('click', end);

  var state = { svc: 'Lavagem detalhada', car: 'Hatch' };
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function update() {
    var nome = val('f-nome'), bairro = val('f-bairro');
    var msg = 'Olá, Prime Detail! Quero agendar: ' + state.svc + ' para ' + state.car + '.' +
      (nome ? ' Meu nome é ' + nome + '.' : '') + (bairro ? ' Local: ' + bairro + '.' : '');
    document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = 'https://wa.me/5541991198463?text=' + encodeURIComponent(msg); });
    var r = document.getElementById('resumo'); if (r) r.textContent = state.svc + ' · ' + state.car + ' · resposta rápida pelo WhatsApp';
    var done = 2 + (nome ? 1 : 0) + (bairro ? 1 : 0);
    var bar = document.getElementById('progbar'); if (bar) bar.style.width = (done * 25) + '%';
    var pl = document.getElementById('proglabel'); if (pl) pl.textContent = done === 4 ? 'Pronto para enviar' : done + ' de 4 · quase lá';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-chip]'); if (!b) return;
    var g = b.getAttribute('data-chip'); state[g] = b.getAttribute('data-val');
    document.querySelectorAll('[data-chip="' + g + '"]').forEach(function (x) {
      var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    update();
  });
  ['f-nome', 'f-bairro'].forEach(function (id) { var f = document.getElementById(id); if (f) f.addEventListener('input', update); });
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
    const rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;
    const fine = window.matchMedia && matchMedia('(pointer: fine)').matches;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&';
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target, fin = el.getAttribute('data-text') || el.textContent;
        el.setAttribute('data-text', fin);
        let f = 0; const total = 16;
        const tick = () => {
          f++;
          el.textContent = fin.split('').map((c, i) => (c === ' ' || i < fin.length * f / total) ? c : chars[Math.floor(Math.random() * chars.length)]).join('');
          if (f < total) setTimeout(tick, 35); else el.textContent = fin;
        };
        tick();
      }), { threshold: 0.6 });
      document.querySelectorAll('.decode').forEach((el) => io.observe(el));
    }
    if (fine) {
      document.querySelectorAll('.mag').forEach((b) => {
        b.addEventListener('mousemove', (e) => { const r = b.getBoundingClientRect(); b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px'); b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px'); });
        b.addEventListener('mouseleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
      });
      document.querySelectorAll('.tilt').forEach((t) => {
        t.addEventListener('mousemove', (e) => { const r = t.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; t.style.setProperty('--ry', ((x - 0.5) * 10).toFixed(2) + 'deg'); t.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg'); t.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); t.style.setProperty('--gy', (y * 100).toFixed(1) + '%'); });
        t.addEventListener('mouseleave', () => { t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg'); });
      });
    }
    let last = window.scrollY, rest;
    window.addEventListener('scroll', () => {
      const v = window.scrollY - last; last = window.scrollY;
      const sk = Math.max(-5, Math.min(5, v * 0.12)).toFixed(2) + 'deg';
      document.querySelectorAll('.jelly').forEach((j) => j.style.setProperty('--skew', sk));
      clearTimeout(rest); rest = setTimeout(() => document.querySelectorAll('.jelly').forEach((j) => j.style.setProperty('--skew', '0deg')), 120);
    }, { passive: true });
  })();

  if (!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()')) && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('rvjs');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  }
})();
