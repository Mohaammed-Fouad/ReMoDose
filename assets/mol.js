// ReMoDose hero: DPD (DPYD gene product) with 5-FU, PDB 1H7X, rendered with 3Dmol.js.
(function () {
  var stage = document.getElementById('mol-stage');
  if (!stage || !window.$3Dmol) return;
  var fig = document.getElementById('mol');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = window.matchMedia('(pointer: coarse)').matches;

  var C = {
    bone: '#E9E1CF', graphite: '#7A7366', cof: '#8D877B',
    drug: '#E2482F', variant: '#F0B43C', fe: '#B4612C', s: '#D7A646'
  };
  var CAPS = {
    whole: '<b>DPD</b>, the enzyme made by the DPYD gene, with the chemotherapy 5-FU (red) bound where it is broken down.',
    pocket: '<b>The 5-FU pocket.</b> The drug is held by Asn609, Asn668, Asn736 and Thr737, next to the FMN cofactor that delivers the electrons.',
    variant: '<b>Asp949</b> sits beside an iron–sulfur cluster in the electron chain. The common variant <b>D949V</b> (c.2846A&gt;T) reduces DPD activity.'
  };

  stage.classList.add('loading');
    var viewer = $3Dmol.createViewer(stage, {
    backgroundColor: '#161513', backgroundAlpha: 0, antialias: true, nomouse: coarse
  });

  // Let the page scroll normally over the viewer: only ctrl/cmd + wheel zooms.
  stage.addEventListener('wheel', function (e) { if (!e.ctrlKey && !e.metaKey) e.stopPropagation(); }, true);

  var tags = [];
  function tag(text, cls, sel) {
    var el = document.createElement('div');
    el.className = 'mol-tag ' + cls;
    el.innerHTML = '<i></i><span>' + text + '</span>';
    fig.appendChild(el);
    tags.push({ el: el, sel: sel, pos: null });
  }

  var src = window.DPD_PDB ? Promise.resolve(window.DPD_PDB) : Promise.reject();
  src.then(function (pdb) {
    var m = viewer.addModel(pdb, 'pdb');
    applyStyle('whole');
    if (viewer.setViewStyle) viewer.setViewStyle({ style: 'outline', color: 'black', width: 0.035 });

    function centroid(sel) {
      var at = m.selectedAtoms(sel), x = 0, y = 0, z = 0;
      at.forEach(function (a) { x += a.x; y += a.y; z += a.z; });
      return at.length ? { x: x / at.length, y: y / at.length, z: z / at.length } : null;
    }
    tag('5-FU', 'is-drug', { chain: 'A', resn: 'URF' });
    tag('D949V', 'is-variant', { chain: 'A', resi: 949, hetflag: false });
    tags.forEach(function (t) { t.pos = centroid(t.sel); });

    viewer.zoomTo();
    viewer.zoom(1.15);
    viewer.render();
    stage.classList.remove('loading');
    fig.classList.add('ready');
    setView('whole', true);
    loop();
  }).catch(function () { stage.classList.remove('loading'); fig.classList.add('failed'); });

  var TARGET = { pocket: { chain: 'A', resn: 'URF' }, variant: { chain: 'A', resi: 949, hetflag: false } };
  var ELEM = { prop: 'elem', map: { C: C.bone, N: '#8FA7C9', O: '#E58C78', S: C.s } };

  function applyStyle(v) {
    viewer.setStyle({}, {});
    var t = TARGET[v];
    if (!t) {
      viewer.setStyle({ chain: 'A', hetflag: false }, { cartoon: { color: C.bone, thickness: 0.45 } });
      viewer.setStyle({ chain: 'B', hetflag: false }, { cartoon: { color: C.graphite, thickness: 0.45 } });
      viewer.setStyle({ resn: ['FAD', 'FMN', 'NDP'] }, { stick: { color: C.cof, radius: 0.16 } });
      viewer.setStyle({ resn: 'SF4' }, { sphere: { scale: 0.55, colorscheme: { prop: 'elem', map: { Fe: C.fe, S: C.s } } } });
      viewer.setStyle({ resn: 'URF' }, { sphere: { color: C.drug, scale: 0.42 }, stick: { color: C.drug, radius: 0.2 } });
    } else {
      // Close-up: only the shell of protein around the site, so nothing hides it.
      var near = function (d) { return { within: { distance: d, sel: t } }; };
      viewer.setStyle(Object.assign({ chain: 'A', hetflag: false, byres: true }, near(16)), { cartoon: { color: C.bone, thickness: 0.4 } });
      viewer.setStyle(Object.assign({ chain: 'B', hetflag: false, byres: true }, near(16)), { cartoon: { color: C.graphite, thickness: 0.4 } });
      viewer.addStyle(Object.assign({ chain: 'A', hetflag: false, byres: true }, near(5)), { stick: { colorscheme: ELEM, radius: 0.15 } });
      viewer.setStyle(Object.assign({ resn: ['FAD', 'FMN', 'NDP'], byres: true }, near(14)), { stick: { color: v === 'pocket' ? C.s : C.cof, radius: 0.17 } });
      viewer.setStyle(Object.assign({ resn: 'SF4', byres: true }, near(16)), { sphere: { scale: 0.6, colorscheme: { prop: 'elem', map: { Fe: C.fe, S: C.s } } } });
      viewer.setStyle(Object.assign({ resn: 'URF', byres: true }, near(16)), { sphere: { color: C.drug, scale: 0.5 }, stick: { color: C.drug, radius: 0.24 } });
    }
    viewer.addStyle({ chain: 'A', resi: 949, hetflag: false }, { stick: { color: C.variant, radius: 0.26 }, sphere: { color: C.variant, scale: 0.3 } });
  }

  var current = 'whole', spinTimer = null, playing = !reduce;
  function setView(v, instant) {
    current = v;
    var d = instant || reduce ? 0 : 1400;
    if (!instant) { applyStyle(v); viewer.render(); }
    viewer.spin(false);
    clearTimeout(spinTimer);
    spinTimer = setTimeout(function () { if (playing) viewer.spin('y', 0.35); }, d + 60);
    if (v === 'whole') { viewer.zoomTo({}, d); if (!d) viewer.zoom(1.15); }
    if (TARGET[v]) viewer.zoomTo({ within: { distance: v === 'variant' ? 15 : 11, sel: TARGET[v] } }, d);
    document.getElementById('mol-cap-text').innerHTML = CAPS[v];
    fig.setAttribute('data-view', v);
    document.querySelectorAll('.mol-views button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-view') === v ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.mol-views button').forEach(function (b) {
    b.addEventListener('click', function () { setView(b.getAttribute('data-view')); });
  });

  var play = document.getElementById('mol-play');
  if (reduce) { play.textContent = '▶'; play.setAttribute('aria-label', 'Play rotation'); }
  play.addEventListener('click', function () {
    playing = !playing;
    viewer.spin(playing ? 'y' : false, 0.35);
    play.textContent = playing ? '❚❚' : '▶';
    play.setAttribute('aria-label', playing ? 'Pause rotation' : 'Play rotation');
  });

  // Keep HTML labels pinned to their atoms while the structure turns.
  function loop() {
    var fr = fig.getBoundingClientRect();
    tags.forEach(function (t) {
      if (!t.pos) return;
      var p = viewer.modelToScreen(t.pos);
      t.el.style.transform = "translate(" + (p.x - fr.left - window.scrollX) + "px," + (p.y - fr.top - window.scrollY) + "px)";
    });
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', function () { viewer.resize(); });
})();
