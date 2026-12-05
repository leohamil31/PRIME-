(function () {
  var PHONE = '5541991198463';
  var state = { svc: 'Lavagem detalhada', car: 'Hatch' };
  var intro = document.getElementById('intro');
  var menu = document.getElementById('mmenu');
  var timer;

  function endIntro() {
    clearTimeout(timer);
    document.body.classList.remove('lock');
    if (intro) intro.classList.add('gone');
  }
  if (sessionStorage.getItem('pd-intro')) { endIntro(); }
  else { try { sessionStorage.setItem('pd-intro', '1'); } catch (e) {} timer = setTimeout(endIntro, 3500); }

  function decode(s) { var t = document.createElement('textarea'); t.innerHTML = s; return t.value; }

  function updateWA() {
    var nome = (document.getElementById('f-nome') || {}).value || '';
    var bairro = (document.getElementById('f-bairro') || {}).value || '';
    var msg = 'Olá, Prime Detail! Quero agendar: ' + state.svc + ' para ' + state.car + '.' +
      (nome.trim() ? ' Meu nome é ' + nome.trim() + '.' : '') +
      (bairro.trim() ? ' Local: ' + bairro.trim() + '.' : '');
    var href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg);
    document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = href; });
    var r = document.getElementById('resumo');
    if (r) r.textContent = state.svc + ' · ' + state.car + ' · resposta rápida pelo WhatsApp';
  }

  function setChip(group, val) {
    state[group] = val;
    document.querySelectorAll('[data-chip="' + group + '"]').forEach(function (b) {
      var on = decode(b.getAttribute('data-val')) === val;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    updateWA();
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act],[data-chip],[data-svc]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'skip') endIntro();
    if (act === 'menu' && menu) { menu.hidden = !menu.hidden; el.setAttribute('aria-expanded', String(!menu.hidden)); }
    if (act === 'close' && menu) menu.hidden = true;
    if (el.hasAttribute('data-chip')) setChip(el.getAttribute('data-chip'), decode(el.getAttribute('data-val')));
    if (el.hasAttribute('data-svc')) setChip('svc', decode(el.getAttribute('data-svc')));
  });
  ['f-nome', 'f-bairro'].forEach(function (id) {
    var f = document.getElementById(id); if (f) f.addEventListener('input', updateWA);
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 860 && menu) menu.hidden = true; });

  // Reveal on scroll (fallback where CSS scroll-driven animations are unsupported)
  if (!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()')) && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('rvjs');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  }
  setChip('svc', state.svc); setChip('car', state.car);
})();
