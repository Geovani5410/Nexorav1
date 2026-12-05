/* NEXORA v5 · storage.js
   Envoltorio de localStorage/sessionStorage. Si el navegador lo bloquea (modo privado,
   política de cookies, archivo abierto desde disco), guarda en memoria y nunca lanza errores. */
(function (g) {
  'use strict';
  var NX = g.NX = g.NX || {};
  var PREFIX = 'nexora5:';

  function make(kind) {
    var mem = {};
    var store = null;
    try {
      store = g[kind];
      var t = PREFIX + '__t';
      store.setItem(t, '1'); store.removeItem(t);
    } catch (e) { store = null; }

    return {
      persistent: !!store,
      get: function (key, fallback) {
        try {
          var raw = store ? store.getItem(PREFIX + key) : mem[key];
          if (raw === null || raw === undefined) return fallback;
          return JSON.parse(raw);
        } catch (e) { return fallback; }
      },
      set: function (key, value) {
        var raw = JSON.stringify(value);
        try { if (store) store.setItem(PREFIX + key, raw); else mem[key] = raw; }
        catch (e) { mem[key] = raw; }
        return value;
      },
      remove: function (key) {
        try { if (store) store.removeItem(PREFIX + key); } catch (e) { /* sin acción */ }
        delete mem[key];
      }
    };
  }

  NX.storage = make('localStorage');     /* progreso y mejores resultados (persisten) */
  NX.session = make('sessionStorage');   /* conversación con NEXA durante la visita */
})(window);
