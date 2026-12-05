/* NEXORA v5 · home.js — interacciones de la página de inicio */
(function (g) {
  'use strict';
  var NX = g.NX = g.NX || {}; (NX.modules = NX.modules || []).push(function () {
    /* Valores: elegir un chip muestra su significado dentro de la misma tarjeta */
    [].slice.call(document.querySelectorAll('.vgroup')).forEach(function (grp) {
      var chips = [].slice.call(grp.querySelectorAll('.vchip')), out = grp.querySelector('.vtext');
      chips.forEach(function (c) {
        c.addEventListener('click', function () {
          chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
          out.textContent = c.getAttribute('data-text');
          out.classList.remove('swap'); void out.offsetWidth; out.classList.add('swap');
        });
      });
    });
    /* Tarjetas de áreas: recuerdan qué área abrir en el organigrama */
    [].slice.call(document.querySelectorAll('[data-org-select]')).forEach(function (a) {
      a.addEventListener('click', function () { NX.session.set('org:select', a.getAttribute('data-org-select')); });
    });
  });
})(window);
