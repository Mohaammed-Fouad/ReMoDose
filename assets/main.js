// ReMoDose — shared behaviour: mobile menu, scroll reveal, hero DNA helix.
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

  // DNA helix (home hero)
  var svg = document.getElementById('helix');
  if (!svg) return;
  var NS = 'http://www.w3.org/2000/svg';
  var W = 400, H = 460, cx = 140, A = 88, N = 23, top = 20, step = (H - 40) / (N - 1), VARIANT = 10;
  var strandA = document.createElementNS(NS, 'path');
  var strandB = document.createElementNS(NS, 'path');
  [strandA, strandB].forEach(function (p, k) {
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', k ? '#A3AECA' : '#4FD1C5');
    p.setAttribute('stroke-width', '2.5');
    p.setAttribute('stroke-linecap', 'round');
  });
  var rungs = [], nodes = [];
  for (var i = 0; i < N; i++) {
    var l = document.createElementNS(NS, 'line');
    l.setAttribute('stroke-width', i === VARIANT ? '3' : '1.5');
    l.setAttribute('stroke-linecap', 'round');
    svg.appendChild(l); rungs.push(l);
  }
  svg.appendChild(strandB); svg.appendChild(strandA);
  for (var j = 0; j < N * 2; j++) {
    var c = document.createElementNS(NS, 'circle');
    svg.appendChild(c); nodes.push(c);
  }
  var ring = document.createElementNS(NS, 'circle');
  ring.setAttribute('fill', 'none'); ring.setAttribute('stroke', '#F2895B'); ring.setAttribute('stroke-width', '1.5');
  svg.appendChild(ring);

  function draw(phase) {
    var dA = '', dB = '';
    for (var y = top; y <= H - top; y += 4) {
      var a = phase + (y - top) / step * 0.5;
      var xa = cx + A * Math.sin(a), xb = cx - A * Math.sin(a);
      dA += (y === top ? 'M' : 'L') + xa.toFixed(1) + ' ' + y;
      dB += (y === top ? 'M' : 'L') + xb.toFixed(1) + ' ' + y;
    }
    strandA.setAttribute('d', dA); strandB.setAttribute('d', dB);
    for (var i = 0; i < N; i++) {
      var yy = top + i * step, a2 = phase + i * 0.5;
      var x1 = cx + A * Math.sin(a2), x2 = cx - A * Math.sin(a2), depth = (Math.cos(a2) + 1) / 2;
      var r = rungs[i], v = i === VARIANT;
      r.setAttribute('x1', x1); r.setAttribute('x2', x2); r.setAttribute('y1', yy); r.setAttribute('y2', yy);
      r.setAttribute('stroke', v ? '#F2895B' : 'rgba(163,174,202,' + (0.18 + depth * 0.35).toFixed(2) + ')');
      var n1 = nodes[i * 2], n2 = nodes[i * 2 + 1];
      n1.setAttribute('cx', x1); n1.setAttribute('cy', yy); n1.setAttribute('r', (2.2 + depth * 2.6).toFixed(1));
      n2.setAttribute('cx', x2); n2.setAttribute('cy', yy); n2.setAttribute('r', (2.2 + (1 - depth) * 2.6).toFixed(1));
      n1.setAttribute('fill', v ? '#F2895B' : '#4FD1C5');
      n2.setAttribute('fill', v ? '#F2895B' : '#A3AECA');
      if (v) {
        ring.setAttribute('cx', x1); ring.setAttribute('cy', yy);
        ring.setAttribute('r', 10 + 3 * Math.sin(phase * 6));
        ring.setAttribute('opacity', 0.5 + 0.4 * Math.sin(phase * 6));
      }
    }
  }
  var ph = 0.6;
  draw(ph);
  if (reduce) return;
  var visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(svg);
  }
  (function loop() {
    if (visible && !document.hidden) { ph += 0.006; draw(ph); }
    requestAnimationFrame(loop);
  })();
})();
