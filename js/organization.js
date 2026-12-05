/* NEXORA v5 · organization.js
   Organigrama interactivo. Usa NX.data.org (estructura de la imagen original + objetivos y funciones
   del organigrama funcional del Manual de bienvenida). No inventa puestos ni nombres.
   - Pantallas anchas: filas con líneas SVG que se iluminan al seleccionar.
   - Pantallas estrechas: lista anidada (sin líneas), pensada para tacto. */
(function (g) {
  'use strict';
  var NX = g.NX = g.NX || {}; (NX.modules = NX.modules || []).push(function () {
    var root = document.querySelector('[data-org]'); if (!root) return;
    var flat = NX.data.flattenOrg(), byId = flat.byId, sel = 'ceo';
    var mq = g.matchMedia('(min-width:900px)');

    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function path(id) { var p = [], n = byId[id]; while (n) { p.unshift(n.id); n = n.parent ? byId[n.parent] : null; } return p; }
    function kids(id) { return byId[id].children.map(function (c) { return byId[c]; }); }
    function sub(n) {
      if (n.kind === 'area') { var d = kids(n.id).length, o = 0; kids(n.id).forEach(function (x) { o += x.children.length; }); return d + (d === 1 ? ' departamento' : ' departamentos') + ' · ' + o + (o === 1 ? ' oficina' : ' oficinas'); }
      if (n.kind === 'dept') return n.children.length + (n.children.length === 1 ? ' oficina' : ' oficinas');
      if (n.kind === 'ceo') return 'Dirección general';
      return '';
    }
    function btn(n) {
      var on = n.id === sel, inPath = path(sel).indexOf(n.id) > -1;
      return '<button type="button" class="onode k-' + n.kind + (inPath ? ' in-path' : '') + '" data-id="' + n.id + '"' + (on ? ' aria-current="true"' : '') + '>' +
        '<span class="ot">' + esc(n.kind === 'ceo' ? 'CEO' : n.label) + '</span>' + (sub(n) ? '<span class="os">' + esc(sub(n)) + '</span>' : '') + '</button>';
    }

    /* Nodos visibles según la selección: el área y departamento del camino se expanden */
    function expanded() {
      var p = path(sel), out = {};
      p.forEach(function (id) { out[id] = true; });
      return out;
    }

    function renderWide() {
      var ex = expanded(), p = path(sel), area = p.filter(function (id) { return byId[id].kind === 'area'; })[0],
          dept = p.filter(function (id) { return byId[id].kind === 'dept'; })[0] || (byId[sel].kind === 'dept' ? sel : null);
      var h = '<div class="org-tree" data-tree><svg class="org-svg" aria-hidden="true" focusable="false"></svg>';
      h += '<div class="org-row r0">' + btn(byId.ceo) + btn(byId.asistente) + '</div>';
      h += '<div class="org-row r1">' + kids('ceo').filter(function (n) { return n.kind === 'area'; }).map(btn).join('') + '</div>';
      if (area) h += '<div class="org-row r2" data-parent="' + area + '">' + kids(area).map(btn).join('') + '</div>';
      if (dept) h += '<div class="org-row r3" data-parent="' + dept + '">' + kids(dept).map(btn).join('') + '</div>';
      if (sel === 'ceo') h += '<p class="org-hint">Toca un área para desplegar sus departamentos y oficinas.</p>';
      return h + '</div>';
    }

    function renderNarrow() {
      var p = path(sel);
      function branch(n) {
        var open = p.indexOf(n.id) > -1 && n.children.length && n.kind !== 'ceo';
        var h = '<li>' + btn(n);
        if (open) h += '<ul>' + kids(n.id).map(branch).join('') + '</ul>';
        return h + '</li>';
      }
      var h = '<ul class="org-list"><li>' + btn(byId.ceo) + '<ul>' + btn2(byId.asistente) + kids('ceo').filter(function (n) { return n.kind === 'area'; }).map(branch).join('') + '</ul></li></ul>';
      return h;
    }
    function btn2(n) { return '<li>' + btn(n) + '</li>'; }

    function detail() {
      var n = byId[sel], p = path(sel), crumbs = p.map(function (id) { return byId[id]; });
      var area = crumbs.filter(function (c) { return c.kind === 'area'; })[0];
      var h = '<div class="od-main"><div class="od-head"><span class="od-level">' + esc(n.level) + '</span><h3>' + esc(n.kind === 'ceo' ? n.name : n.name) + '</h3>';
      if (n.gerencia) h += '<p class="od-sub">En el organigrama funcional: ' + esc(n.gerencia) + '</p>';
      h += '</div>';
      if (crumbs.length > 1) {
        h += '<nav class="od-crumbs" aria-label="Ruta jerárquica"><ol>' + crumbs.map(function (c, i) {
          return '<li>' + (i < crumbs.length - 1 ? '<button type="button" data-id="' + c.id + '">' + esc(c.kind === 'ceo' ? 'CEO' : c.label) + '</button>' : '<span aria-current="true">' + esc(c.kind === 'ceo' ? 'CEO' : c.label) + '</span>') + '</li>';
        }).join('') + '</ol></nav>';
        h += '<p class="od-rel"><b>Depende de:</b> ' + esc(byId[n.parent].kind === 'ceo' ? 'CEO · Dirección general' : byId[n.parent].name) + '</p>';
      } else h += '<p class="od-rel">Máxima autoridad de la estructura.</p>';
      if (n.objective) h += '<p class="od-obj"><b>Objetivo:</b> ' + esc(n.objective) + '</p>';
      h += '</div><div class="od-side">';
      if (n.functions) h += '<h4>Funciones principales</h4><ol class="od-fn">' + n.functions.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ol>';
      else if (area) {
        h += '<p class="od-note">Las funciones detalladas de este nivel no aparecen en el organigrama funcional. Estas son las del área a la que pertenece:</p>' +
          '<h4>Funciones de ' + esc(area.name) + '</h4><ol class="od-fn">' + area.functions.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ol>';
      }
      var ch = kids(n.id);
      if (ch.length) h += '<h4>Tiene a su cargo</h4><ul class="od-kids">' + ch.map(function (c) { return '<li><button type="button" data-id="' + c.id + '">' + esc(c.label) + '</button></li>'; }).join('') + '</ul>';
      return h + '</div>';
    }

    /* Líneas SVG entre nodos visibles (solo en pantallas anchas) */
    function lines() {
      var tree = root.querySelector('[data-tree]'); if (!tree) return;
      var svg = tree.querySelector('svg'), tr = tree.getBoundingClientRect(), p = path(sel), out = '';
      svg.setAttribute('viewBox', '0 0 ' + tr.width + ' ' + tr.height); svg.setAttribute('width', tr.width); svg.setAttribute('height', tr.height);
      function pos(id) { var e = tree.querySelector('[data-id="' + id + '"]'); if (!e) return null; var r = e.getBoundingClientRect(); return { l: r.left - tr.left, r: r.right - tr.left, t: r.top - tr.top, b: r.bottom - tr.top, cx: r.left - tr.left + r.width / 2, cy: r.top - tr.top + r.height / 2 }; }
      function edge(a, b) {
        var A = pos(a), B = pos(b); if (!A || !B) return;
        var lit = p.indexOf(a) > -1 && p.indexOf(b) > -1, down = a === sel, cls = 'e' + (lit ? ' lit' : down ? ' kids' : '');
        var d;
        if (a === 'ceo' && b === 'asistente') d = 'M' + A.r + ' ' + A.cy + ' L' + B.l + ' ' + B.cy;
        else { var m = (A.b + B.t) / 2; d = 'M' + A.cx + ' ' + A.b + ' C' + A.cx + ' ' + m + ',' + B.cx + ' ' + m + ',' + B.cx + ' ' + B.t; }
        out += '<path class="' + cls + '" d="' + d + '"/>';
      }
      var seenEdges = {};
      tree.querySelectorAll('[data-id]').forEach(function (e) {
        var id = e.getAttribute('data-id'), n = byId[id];
        if (n.parent && tree.querySelector('[data-id="' + n.parent + '"]') && !seenEdges[id]) { seenEdges[id] = 1; edge(n.parent, id); }
      });
      /* las aristas resaltadas van al final para quedar encima */
      svg.innerHTML = out;
      var litEls = [].slice.call(svg.querySelectorAll('.e.lit, .e.kids')); litEls.forEach(function (e) { svg.appendChild(e); });
    }

    var det = root.querySelector('.org-detail');
    function render(focusId) {
      var wide = mq.matches, stage = root.querySelector('.org-stage');
      if (!stage) {
        root.innerHTML = '<div class="org-stage"></div><aside class="org-detail" aria-live="polite" aria-label="Detalle del puesto seleccionado"></aside>';
        stage = root.querySelector('.org-stage'); det = root.querySelector('.org-detail');
      }
      stage.innerHTML = wide ? renderWide() : renderNarrow();
      stage.classList.toggle('is-wide', wide);
      det.innerHTML = detail();
      if (wide) requestAnimationFrame(lines);
      if (focusId) { var f = stage.querySelector('[data-id="' + focusId + '"]'); if (f) f.focus({ preventScroll: true }); }
    }
    function choose(id) {
      if (!byId[id]) return;
      /* tocar de nuevo un área o departamento ya seleccionado lo contrae al nivel superior */
      sel = (id === sel && (byId[id].kind === 'area' || byId[id].kind === 'dept')) ? byId[id].parent : id;
      render(sel);
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-id]'); if (!b || !root.contains(b)) return;
      choose(b.getAttribute('data-id'));
    });
    /* Flechas: ←/→ dentro de una fila; ↑/↓ cambian de nivel */
    root.addEventListener('keydown', function (e) {
      var b = e.target.closest('.onode'); if (!b) return;
      var row = b.parentElement, sibs = [].slice.call(row.querySelectorAll('.onode')), i = sibs.indexOf(b), t = null;
      if (!root.querySelector('.is-wide')) return;
      if (e.key === 'ArrowRight') t = sibs[i + 1]; else if (e.key === 'ArrowLeft') t = sibs[i - 1];
      else if (e.key === 'ArrowDown') { var nx = row.nextElementSibling; t = nx && nx.querySelector('.onode'); }
      else if (e.key === 'ArrowUp') { var pv = row.previousElementSibling; t = pv && pv.querySelector('.onode.in-path, .onode'); }
      if (t) { e.preventDefault(); t.focus(); }
    });

    var pre = NX.session.get('org:select', null);
    if (pre && byId[pre]) { sel = pre; NX.session.remove('org:select'); }
    render();
    var tick = 0;
    function relayout() { clearTimeout(tick); tick = setTimeout(function () { render(); }, 120); }
    mq.addEventListener('change', relayout);
    if (g.ResizeObserver) { var last = root.getBoundingClientRect().width; new ResizeObserver(function () { var w = root.getBoundingClientRect().width; if (Math.abs(w - last) > 2) { last = w; if (mq.matches) requestAnimationFrame(lines); } }).observe(root); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (mq.matches) lines(); });
  });
})(window);
