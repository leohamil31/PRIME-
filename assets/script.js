(function () {
  var intro = document.getElementById('intro');
  var t;
  function end() { clearTimeout(t); document.body.classList.remove('lock'); if (intro) intro.classList.add('gone'); }
  t = setTimeout(end, 5300);
  var skip = document.getElementById('skip'); if (skip) skip.addEventListener('click', end);
  if (!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()')) && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('rvjs');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  }
})();
