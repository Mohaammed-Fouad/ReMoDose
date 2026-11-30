// ReMoDose — shared behaviour: mobile menu and scroll reveal.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Reveal on scroll
  if ('IntersectionObserver' in window && !reduce) {
    var els = document.querySelectorAll('[data-reveal] > *');
    els.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = ((Array.prototype.indexOf.call(el.parentNode.children, el) % 4) * 70) + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

})();
