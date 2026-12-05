/* NEXORA v5 · tour.js — recorrido “Descubre NEXORA” (pestañas accesibles + progreso) */
(function (g) {
  'use strict';
  var NX = g.NX = g.NX || {}; (NX.modules = NX.modules || []).push(function () {
    var root = document.getElementById('tour'); if (!root) return;
    var tabs = [].slice.call(root.querySelectorAll('[role="tab"]')),
        panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); }),
        prog = root.querySelector('.tour-prog'), bar = prog.querySelector('i'),
        stepEl = root.querySelector('[data-tour-step]'), seenEl = root.querySelector('[data-tour-seen]'),
        prev = root.querySelector('[data-tour-prev]'), next = root.querySelector('[data-tour-next]'),
        seen = NX.storage.get('tour:seen', []), cur = 0, n = tabs.length;

    function paint() {
      tabs.forEach(function (t, i) {
        var on = i === cur;
        t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
        t.classList.toggle('is-seen', seen.indexOf(panels[i].id) > -1);
        panels[i].hidden = !on;
      });
      var k = (cur + 1) / n;
      bar.style.transform = 'scaleX(' + k.toFixed(3) + ')';
      prog.setAttribute('aria-valuenow', cur + 1); prog.setAttribute('aria-valuetext', 'Paso ' + (cur + 1) + ' de ' + n);
      stepEl.textContent = 'Paso ' + (cur + 1) + ' de ' + n;
      seenEl.textContent = seen.length + ' de ' + n + ' temas explorados';
      prev.disabled = cur === 0;
      next.textContent = cur === n - 1 ? 'Volver al inicio del recorrido' : 'Siguiente';
    }
    function go(i, focus, scroll) {
      cur = (i + n) % n;
      var id = panels[cur].id;
      if (seen.indexOf(id) < 0) { seen.push(id); NX.storage.set('tour:seen', seen); }
      paint();
      if (focus) tabs[cur].focus();
      var p = panels[cur]; p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter');
      if (scroll) { var r = root.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .5) root.scrollIntoView({ behavior: NX.reduced() ? 'auto' : 'smooth', block: 'start' }); }
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { go(i); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, d = k === 'ArrowDown' || k === 'ArrowRight' ? 1 : k === 'ArrowUp' || k === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); go(cur + d, true); }
        else if (k === 'Home') { e.preventDefault(); go(0, true); }
        else if (k === 'End') { e.preventDefault(); go(n - 1, true); }
      });
    });
    prev.addEventListener('click', function () { go(cur - 1); });
    next.addEventListener('click', function () { go(cur === n - 1 ? 0 : cur + 1); });

    /* Enlaces antiguos de v4 (#historia, #valores…) abren el paso correspondiente */
    function fromHash() {
      var id = location.hash.slice(1), i = panels.map(function (p) { return p.id; }).indexOf(id);
      if (i > -1) { go(i, false, true); } else if (id === 'tour') go(cur);
    }
    g.addEventListener('hashchange', fromHash);
    paint(); seen = seen.filter(function (s) { return panels.some(function (p) { return p.id === s; }); });
    if (seen.indexOf(panels[0].id) < 0) { seen.push(panels[0].id); NX.storage.set('tour:seen', seen); paint(); }
    if (location.hash) fromHash();

    /* Historia: tres etapas con sus párrafos */
    var h = root.querySelector('[data-hist-root]');
    if (h) {
      var nodes = [].slice.call(h.querySelectorAll('.hist-node')), ps = [].slice.call(h.querySelectorAll('.hist-p'));
      nodes.forEach(function (nd, i) {
        nd.addEventListener('click', function () {
          nodes.forEach(function (o, j) { o.setAttribute('aria-pressed', i === j ? 'true' : 'false'); o.classList.toggle('done', j < i); });
          ps.forEach(function (p, j) { p.classList.toggle('on', i === j); });
        });
      });
    }
  });
})(window);
