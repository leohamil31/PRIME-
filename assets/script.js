(function () {
  var intro = document.getElementById('intro');
  var t;
  function end() { clearTimeout(t); document.body.classList.remove('lock'); if (intro) intro.classList.add('gone'); }
  t = setTimeout(end, 3500);
  var skip = document.getElementById('skip'); if (skip) skip.addEventListener('click', end);

  var state = { svc: 'Lavagem detalhada', car: 'Hatch' };
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function update() {
    var nome = val('f-nome'), bairro = val('f-bairro');
    var msg = 'Olá, Prime Detail! Quero agendar: ' + state.svc + ' para ' + state.car + '.' +
      (nome ? ' Meu nome é ' + nome + '.' : '') + (bairro ? ' Local: ' + bairro + '.' : '');
    document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = 'https://wa.me/5541991198463?text=' + encodeURIComponent(msg); });
    var r = document.getElementById('resumo'); if (r) r.textContent = state.svc + ' · ' + state.car + ' · resposta rápida pelo WhatsApp';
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

  if (!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()')) && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('rvjs');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  }
})();
