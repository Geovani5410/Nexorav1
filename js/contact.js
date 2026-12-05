/* NEXORA v5 · contact.js — tarjeta digital: compartir, guardar contacto (.vcf) y tarjeta con volteo (frente/reverso).
   El volteo lo gestiona script.js (.flip, igual que misión y visión). Usa solo datos de contacto existentes. */
(function (g) {
  'use strict';
  var NX = g.NX = g.NX || {}; (NX.modules = NX.modules || []).push(function () {
    var box = document.querySelector('[data-card-actions]'); if (!box) return;
    var C = NX.data.contact;

    function download(blob, name) {
      var url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 800);
    }
    function summary() { return C.name + ' — ' + C.slogan + '\nTel.: ' + C.phoneDisplay + '\nCorreo: ' + C.email + '\nInstagram: @' + C.instagramHandle; }

    /* Compartir: hoja nativa del sistema si existe; si no, copia el texto de la tarjeta */
    box.querySelector('[data-card-share]').addEventListener('click', function () {
      var data = { title: 'Tarjeta digital de NEXORA', text: summary() };
      if (/^https?:/.test(location.protocol)) data.url = location.href.split('#')[0] + '#tarjeta';
      if (navigator.share) {
        navigator.share(data).catch(function (e) { if (e && e.name !== 'AbortError') NX.copy(summary(), 'Datos de la tarjeta copiados'); });
      } else NX.copy(summary() + (data.url ? '\n' + data.url : ''), 'Datos de la tarjeta copiados');
    });

    /* Contacto .vcf (compatible con Android, iPhone y la mayoría de agendas) */
    box.querySelector('[data-card-vcf]').addEventListener('click', function () {
      var v = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + C.name, 'ORG:' + C.name, 'TEL;TYPE=WORK,VOICE:' + C.phoneTel,
        'EMAIL;TYPE=INTERNET:' + C.email, 'URL:' + C.instagramUrl, 'NOTE:' + C.slogan, 'END:VCARD'].join('\r\n');
      download(new Blob([v], { type: 'text/vcard;charset=utf-8' }), 'nexora.vcf');
      NX.toast('Contacto descargado');
    });

    /* Tarjeta con imágenes: la proporción del volteo se toma de la imagen del frente.
       Si las imágenes no están en img/, se muestra la tarjeta de respaldo hecha con código. */
    var flip = document.querySelector('[data-card-flip]'), fb = document.querySelector('[data-card-fallback]'),
        hint = document.querySelector('[data-card-hint]'), imgs = [].slice.call(document.querySelectorAll('[data-card-img]')),
        dls = [].slice.call(box.querySelectorAll('[data-card-dl]')), shown = false;
    function ratio(img) { if (img.naturalWidth && flip) flip.firstElementChild.style.setProperty('--card-ratio', img.naturalWidth + ' / ' + img.naturalHeight); }
    function useFallback() {
      if (shown) return; shown = true;
      if (flip) flip.hidden = true; if (hint) hint.hidden = true; if (fb) fb.hidden = false;
      dls.forEach(function (a) { a.hidden = true; });
    }
    imgs.forEach(function (img, i) {
      if (img.complete) { if (!img.naturalWidth) useFallback(); else if (i === 0) ratio(img); }
      img.addEventListener('load', function () { if (i === 0) ratio(img); });
      img.addEventListener('error', useFallback);
    });
  });
})(window);
