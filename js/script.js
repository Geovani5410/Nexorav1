/* NEXORA v5 · script.js
   Comportamientos compartidos por todas las páginas. Conserva las funciones de v4
   (menú móvil, pestañas con seguimiento, tarjetas que voltean, un solo video a la vez,
   aviso si falta un video, año del pie) y añade ayudas comunes (copiar, avisos, arranque). */
(function (g) {
  'use strict';
  var NX = g.NX = g.NX || {};
  var doc = document;

  NX.ready = function (fn) {
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', fn); else fn();
  };

  /* ---------- Aviso breve (región aria-live) ---------- */
  var toastTimer = 0;
  NX.toast = function (msg, kind) {
    var el = doc.getElementById('toast');
    if (!el) { el = doc.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); doc.body.appendChild(el); }
    el.textContent = msg; el.setAttribute('data-kind', kind || 'ok');
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  };

  /* ---------- Mantener a la vista una tarjeta que cambió de contenido (la cabecera fija podría taparla) ---------- */
  NX.keepInView = function (el) {
    if (!el || !el.getBoundingClientRect) return;
    var r = el.getBoundingClientRect();
    if (r.top < 150 || r.top > g.innerHeight * 0.7) el.scrollIntoView({ block: 'start', behavior: NX.reduced() ? 'auto' : 'smooth' });
  };

  /* ---------- Copiar al portapapeles (con respaldo para navegadores antiguos) ---------- */
  NX.copy = function (text, okMsg) {
    function ok() { NX.toast(okMsg || 'Copiado'); return true; }
    function fallback() {
      try {
        var ta = doc.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
        doc.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
        var done = doc.execCommand('copy'); doc.body.removeChild(ta);
        if (done) return ok();
      } catch (e) { /* sigue */ }
      NX.toast('No se pudo copiar. Selecciona el texto y cópialo manualmente.', 'err'); return false;
    }
    if (g.navigator && navigator.clipboard && g.isSecureContext) {
      return navigator.clipboard.writeText(text).then(ok, fallback);
    }
    return Promise.resolve(fallback());
  };

  /* ---------- Menú móvil: se cierra al elegir página, con Escape, al tocar fuera o en pantalla grande ---------- */
  function initMenu() {
    var btn = doc.querySelector('.menu-btn'), menu = doc.getElementById('menu');
    if (!btn || !menu) return;
    function set(open) {
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.querySelector('.menu-label').textContent = open ? 'Cerrar' : 'Menú';
    }
    btn.addEventListener('click', function () { set(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    g.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); btn.focus(); }
    });
    doc.addEventListener('click', function (e) { if (!e.target.closest('.top')) set(false); });
    if (g.matchMedia) g.matchMedia('(min-width:900px)').addEventListener('change', function () { set(false); });
  }

  /* ---------- Pestañas de página: resalta la que se está viendo ---------- */
  function initTabs() {
    var tabs = [].slice.call(doc.querySelectorAll('.tabs a')), bar = doc.querySelector('.tabs');
    if (!tabs.length || !g.IntersectionObserver) return;
    var current = null;
    function show(t) {
      var l = t.offsetLeft, r = l + t.offsetWidth;
      if (l < bar.scrollLeft + 8 || r > bar.scrollLeft + bar.clientWidth - 8) bar.scrollLeft = l - (bar.clientWidth - t.offsetWidth) / 2;
    }
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var t = tabs.filter(function (x) { return x.hash === '#' + e.target.id; })[0];
        if (!t || t === current) return;
        current = t;
        tabs.forEach(function (x) { x.classList.toggle('on', x === t); if (x === t) x.setAttribute('aria-current', 'location'); else x.removeAttribute('aria-current'); });
        requestAnimationFrame(function () { show(t); });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    tabs.forEach(function (t) { var el = doc.getElementById(t.hash.slice(1)); if (el) spy.observe(el); });
  }

  /* ---------- Tarjetas que voltean (misión y visión) ---------- */
  function initFlips() {
    [].slice.call(doc.querySelectorAll('.flip')).forEach(function (c) {
      c.addEventListener('click', function () { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); });
    });
  }

  /* ---------- Videos: uno a la vez, indicador de carga y aviso si falta el archivo ---------- */
  function initVideos() {
    var vids = [].slice.call(doc.querySelectorAll('video'));
    vids.forEach(function (v) {
      var frame = v.closest('.vframe');
      v.addEventListener('play', function () { vids.forEach(function (o) { if (o !== v) o.pause(); }); });
      if (frame) {
        ['loadstart', 'waiting', 'seeking'].forEach(function (ev) { v.addEventListener(ev, function () { if (!v.paused || ev === 'loadstart') frame.classList.add('is-loading'); }); });
        ['canplay', 'playing', 'pause', 'ended', 'error'].forEach(function (ev) { v.addEventListener(ev, function () { frame.classList.remove('is-loading'); }); });
      }
      var src = v.querySelector('source');
      if (src) src.addEventListener('error', function () {
        var ph = doc.createElement('div'); ph.className = 'video-ph'; ph.setAttribute('role', 'img'); ph.setAttribute('aria-label', 'Video no disponible');
        ph.textContent = 'Video no disponible por ahora';
        (frame || v).replaceWith(ph);
      });
    });
  }

  /* ---------- Botones de copiar genéricos: <button data-copy="texto" data-copy-msg="..."> ---------- */
  function initCopyButtons() {
    doc.addEventListener('click', function (e) {
      var b = e.target.closest('[data-copy]'); if (!b) return;
      NX.copy(b.getAttribute('data-copy'), b.getAttribute('data-copy-msg'));
    });
  }

  /* ---------- Secuencia de entrada del inicio ---------- */
  function initHeroSequence() {
    var hero = doc.querySelector('.hero');
    if (!hero) return;
    var go = function () { requestAnimationFrame(function () { hero.classList.add('is-go'); }); };
    if (doc.fonts && doc.fonts.ready) { var done = false; var once = function () { if (!done) { done = true; go(); } }; doc.fonts.ready.then(once); setTimeout(once, 700); }
    else go();
  }

  /* ---------- Lienzos de constelación declarados en el HTML ---------- */
  function initConstellations() {
    [].slice.call(doc.querySelectorAll('canvas[data-constellation]')).forEach(function (cv) {
      if (cv.closest('[data-motion]')) return; /* la escena en movimiento gestiona el suyo */
      cv.__c = new NX.Constellation(cv, {});
    });
  }

  NX.ready(function () {
    var y = doc.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
    initMenu(); initTabs(); initFlips(); initVideos(); initCopyButtons(); initHeroSequence();
    initConstellations();
    NX.initEffects();
    /* Los módulos de página se registran en NX.modules y arrancan aquí */
    (NX.modules || []).forEach(function (fn) { try { fn(); } catch (e) { if (g.console) console.error('[NEXORA]', e); } });
  });
})(window);
