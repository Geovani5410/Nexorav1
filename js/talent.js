/* NEXORA v5 · talent.js — página Talento
   1) Tarjetas de vacantes expandibles  2) Simulador de entrevista (educativo)  3) Ruta de inducción con progreso */
(function (g) {
  'use strict';
  var NX = g.NX = g.NX || {}; (NX.modules = NX.modules || []).push(function () {
    var doc = document;
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

    /* ================= 1) Vacantes ================= */
    [].slice.call(doc.querySelectorAll('[data-vac]')).forEach(function (card, i) {
      var b = card.querySelector('[data-vac-toggle]'), body = card.querySelector('.vac-body');
      function set(open) { body.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false'); b.textContent = open ? 'Ocultar información' : 'Consultar información'; card.classList.toggle('is-open', open); }
      set(i === 0);
      b.addEventListener('click', function () { set(body.hidden); });
    });
    /* Un enlace a #vac-… abre esa tarjeta */
    function openFromHash() { var c = location.hash && doc.querySelector(location.hash + '[data-vac]'); if (c) { var b = c.querySelector('[data-vac-toggle]'); if (b.getAttribute('aria-expanded') === 'false') b.click(); } }
    openFromHash(); g.addEventListener('hashchange', openFromHash);

    /* ================= 2) Simulador de entrevista ================= */
    var sim = doc.querySelector('[data-interview]');
    if (sim) {
      /* Preguntas adaptadas de los “Instrumentos de entrevistas” de NEXORA (fases: caldeamiento, rapport, desarrollo y cierre). */
      var Q = [
        { phase: 'Caldeamiento', q: '¿Cómo se encuentra el día de hoy y qué le motivó a postularse a NEXORA?', tip: 'Sé breve y concreto. Une tu motivación con lo que hace NEXORA: bienestar y desarrollo organizacional.' },
        { phase: 'Caldeamiento', q: 'Si tuviera que describir su trayectoria profesional y su vocación en tres palabras clave, ¿cuáles elegiría y por qué?', tip: 'Elige tres palabras y respalda cada una con un ejemplo real, no con adjetivos sueltos.' },
        { phase: 'Caldeamiento', q: 'Desde su perspectiva personal, ¿qué significa construir entornos laborales saludables en las instituciones de Oaxaca?', tip: 'Relaciona tu respuesta con ideas como comunicación, respeto, clima laboral y prevención de riesgos psicosociales.' },
        { phase: 'Rapport', q: '¿Qué rol juega la empatía y la escucha activa al establecer el primer contacto con un grupo de trabajadoras y trabajadores?', tip: 'Describe qué haces concretamente: preguntar, parafrasear, cuidar el lenguaje no verbal.' },
        { phase: 'Desarrollo', q: '¿Cuál ha sido el mayor reto profesional que ha enfrentado y qué estrategia utilizó?', tip: 'Una estructura útil es Situación, Tarea, Acción y Resultado. Termina con lo que aprendiste.' },
        { phase: 'Desarrollo', q: '¿Cómo maneja la presión cuando debe cumplir actividades con tiempos muy ajustados?', tip: 'Menciona cómo priorizas, cómo pides apoyo y cómo cuidas tu bienestar. Evita decir solo “trabajo bien bajo presión”.' },
        { phase: 'Desarrollo', q: '¿De qué manera asume las críticas constructivas o los ajustes que le solicita su coordinación?', tip: 'Muestra apertura y acción: escuchar, aclarar, aplicar el cambio y dar seguimiento.' },
        { phase: 'Desarrollo', q: '¿Cómo suele resolver los desacuerdos cuando colabora con otras personas en un mismo proyecto?', tip: 'Habla de dialogar, buscar intereses comunes y acordar pasos. Un ejemplo breve ayuda mucho.' },
        { phase: 'Desarrollo', q: '¿Puede compartir un ejemplo en el que su actuación ética y profesional evitó un malentendido grave?', tip: 'Cuida la confidencialidad: no menciones nombres ni datos que identifiquen a personas o instituciones.' },
        { phase: 'Cierre', q: '¿Tiene alguna duda o comentario sobre la dinámica de trabajo o el proceso de selección?', tip: 'Preparar una o dos preguntas propias muestra interés genuino por el puesto y la organización.' }
      ];
      var answers = [], idx = 0;
      var GENERAL = [
        'Prepara dos o tres ejemplos reales de tu experiencia y adáptalos a distintas preguntas.',
        'Usa la estructura Situación, Tarea, Acción y Resultado para ordenar tus respuestas.',
        'Investiga a la organización antes de la entrevista: su misión, sus valores y el puesto.',
        'Cuida la confidencialidad: habla de experiencias sin datos que identifiquen a otras personas.',
        'Responde con calma y pide un momento si necesitas pensar. Escuchar bien también es una competencia.',
        'Lleva preguntas propias para el cierre.'
      ];

      function view(h, nofocus) { sim.innerHTML = h; var f = sim.querySelector('[data-focus]'); if (!nofocus) { NX.keepInView(sim.firstElementChild); if (f) f.focus({ preventScroll: true }); } }

      function intro(first) {
        view('<div class="sim-card"><h3>Simulador de entrevista laboral</h3>' +
          '<p>Responderás <b>' + Q.length + ' preguntas</b> basadas en los instrumentos de entrevista de NEXORA. Escribe con tus palabras, avanza a tu ritmo y al final revisa tus respuestas con recomendaciones generales.</p>' +
          '<ul class="sim-points"><li>Es un ejercicio educativo de práctica.</li><li>No es un diagnóstico psicológico ni una evaluación profesional certificada.</li><li>Tus respuestas no se envían ni se guardan: solo existen en esta pantalla.</li></ul>' +
          '<button type="button" class="btn btn-solid" data-start data-focus>Iniciar entrevista</button></div>', first === true);
        sim.querySelector('[data-start]').addEventListener('click', function () { answers = []; idx = 0; ask(); });
      }

      function ask() {
        var q = Q[idx], pct = Math.round(idx / Q.length * 100), val = answers[idx] || '';
        view('<div class="sim-card"><div class="sim-prog" role="progressbar" aria-valuemin="0" aria-valuemax="' + Q.length + '" aria-valuenow="' + idx + '" aria-label="Progreso de la entrevista"><i style="transform:scaleX(' + (idx / Q.length).toFixed(3) + ')"></i></div>' +
          '<p class="sim-step">Pregunta ' + (idx + 1) + ' de ' + Q.length + ' <span class="sim-phase">' + esc(q.phase) + '</span></p>' +
          '<h3 class="sim-q" id="simq">' + esc(q.q) + '</h3>' +
          '<label class="sr-only" for="sima">Tu respuesta</label>' +
          '<textarea id="sima" rows="6" maxlength="1500" aria-describedby="simq simcount" placeholder="Escribe tu respuesta aquí…" data-focus>' + esc(val) + '</textarea>' +
          '<p class="sim-count" id="simcount"><span data-chars>' + val.length + '</span> / 1500 caracteres</p>' +
          '<div class="sim-actions"><button type="button" class="btn btn-outline" data-back' + (idx === 0 ? ' disabled' : '') + '>Anterior</button>' +
          '<button type="button" class="btn btn-ghost-dark" data-skip>Saltar</button>' +
          '<button type="button" class="btn btn-solid" data-next>' + (idx === Q.length - 1 ? 'Terminar y revisar' : 'Siguiente pregunta') + '</button></div></div>');
        var ta = sim.querySelector('#sima'), cnt = sim.querySelector('[data-chars]');
        ta.addEventListener('input', function () { cnt.textContent = ta.value.length; });
        ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); save(); step(1); } });
        function save() { answers[idx] = ta.value.trim(); }
        function step(d) { idx += d; if (idx >= Q.length) review(); else ask(); }
        sim.querySelector('[data-next]').addEventListener('click', function () { save(); step(1); });
        sim.querySelector('[data-skip]').addEventListener('click', function () { save(); step(1); });
        sim.querySelector('[data-back]').addEventListener('click', function () { save(); step(-1); });
      }

      function words(t) { return t ? t.split(/\s+/).filter(Boolean).length : 0; }
      function insight(a, q) {
        var n = words(a);
        if (!n) return { k: 'empty', t: 'Sin respuesta', d: 'Intenta responder aunque sea con una idea breve.' };
        var out = [], ex = /por ejemplo|una vez|cuando|durante|en mi |trabaj[ée] |proyecto|caso/i.test(a), res = /logr|result|aprend|mejor|solucion|concl/i.test(a);
        var k = 'ok', t = 'Buena extensión';
        if (n < 15) { k = 'short'; t = 'Muy breve'; out.push('Amplía con un ejemplo concreto.'); }
        else if (n > 220) { k = 'long'; t = 'Muy extensa'; out.push('Sintetiza: en una entrevista conviene responder en uno o dos minutos.'); }
        else {
          if (!ex) out.push('Podrías sumar un ejemplo real para dar mayor claridad.');
          if (!res) out.push('Cierra con el resultado o lo que aprendiste.');
          if (!out.length) out.push('Buena estructura: tiene ejemplo y cierre.');
        }
        return { k: k, t: t, d: out.join(' ') };
      }

      function review() {
        var answered = answers.filter(function (a) { return a; }).length, h = '';
        Q.forEach(function (q, i) {
          var a = answers[i] || '', r = insight(a, q);
          h += '<li class="rv-item"><p class="rv-q"><span>' + (i + 1) + '.</span> ' + esc(q.q) + '</p>' +
            '<p class="rv-a' + (a ? '' : ' empty') + '">' + (a ? esc(a) : 'No respondiste esta pregunta.') + '</p>' +
            '<p class="rv-note"><span class="rv-tag t-' + r.k + '">' + r.t + '</span> ' + esc(r.d) + '</p>' +
            '<p class="rv-tip"><b>Pista:</b> ' + esc(q.tip) + '</p></li>';
        });
        view('<div class="sim-card"><div class="sim-prog done" role="progressbar" aria-valuemin="0" aria-valuemax="' + Q.length + '" aria-valuenow="' + Q.length + '" aria-label="Entrevista completada"><i style="transform:scaleX(1)"></i></div>' +
          '<h3 data-focus tabindex="-1">Revisa tus respuestas</h3><p>Respondiste ' + answered + ' de ' + Q.length + ' preguntas. Las observaciones se basan solo en la extensión y en algunas palabras clave: son orientativas, no una calificación.</p>' +
          '<ol class="rv-list">' + h + '</ol>' +
          '<h4>Recomendaciones generales</h4><ul class="sim-points">' + GENERAL.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<p class="note">Este simulador es educativo: no constituye un diagnóstico psicológico ni una evaluación profesional certificada.</p>' +
          '<div class="sim-actions"><button type="button" class="btn btn-outline" data-copyall>Copiar mis respuestas</button><button type="button" class="btn btn-outline" data-txt>Descargar .txt</button><button type="button" class="btn btn-solid" data-again>Practicar de nuevo</button></div></div>');
        function plain() { return Q.map(function (q, i) { return (i + 1) + '. ' + q.q + '\n' + (answers[i] || '(sin respuesta)'); }).join('\n\n'); }
        sim.querySelector('[data-copyall]').addEventListener('click', function () { NX.copy(plain(), 'Respuestas copiadas'); });
        sim.querySelector('[data-txt]').addEventListener('click', function () {
          try {
            var url = URL.createObjectURL(new Blob([plain()], { type: 'text/plain;charset=utf-8' })), a = doc.createElement('a');
            a.href = url; a.download = 'mis-respuestas-entrevista.txt'; doc.body.appendChild(a); a.click(); doc.body.removeChild(a); setTimeout(function () { URL.revokeObjectURL(url); }, 500);
          } catch (e) { NX.toast('No se pudo descargar. Usa “Copiar mis respuestas”.', 'err'); }
        });
        sim.querySelector('[data-again]').addEventListener('click', function () { intro(false); });
      }
      intro(true);
    }

    /* ================= 3) Ruta de inducción ================= */
    var route = doc.querySelector('[data-induction]');
    if (route) {
      var D = NX.data.docs;
      var S = [
        { id: 'bienvenida', t: 'Bienvenida', d: 'Escucha el mensaje de bienvenida al manual de inducción y conoce su propósito: facilitar tu incorporación a NEXORA.', video: { src: 'video/induccion-bienvenida.mp4', poster: 'img/posters/induccion-bienvenida.jpg', t: 'Bienvenida al manual de inducción' }, links: [{ l: 'Manual de bienvenida', h: D.bienvenida.file, ext: 1 }] },
        { id: 'conoce', t: 'Conoce NEXORA', d: NX.data.texts.quienes + ' Recorre su historia, misión, visión y filosofía.', links: [{ l: 'Descubre NEXORA', h: 'nosotros.html#tour' }] },
        { id: 'cultura', t: 'Cultura organizacional', d: NX.data.texts.cultura, links: [{ l: 'Cultura de NEXORA', h: 'nosotros.html#cultura' }, { l: 'Valores', h: 'nosotros.html#valores' }] },
        { id: 'politicas', t: 'Políticas empresariales', d: D.politicas.text, links: [{ l: 'Manual de políticas empresariales', h: D.politicas.file, ext: 1 }] },
        { id: 'reglamento', t: 'Reglamento interno', d: D.reglamento.text, links: [{ l: 'Reglamento interno de trabajo', h: D.reglamento.file, ext: 1 }] },
        { id: 'manuales', t: 'Manuales', d: 'El manual de inducción al puesto organiza tu incorporación en seis fases:', phases: [
            ['Socialización', 'conocer al equipo y las dinámicas de NEXORA'], ['Entrenamiento', 'aprender de forma práctica las funciones de tu puesto'],
            ['Orientación', 'ubicarte en la historia, estructura, normas y protocolos'], ['Alineación', 'conectar tus valores y metas con la misión y filosofía'],
            ['Fidelización', 'fortalecer tu sentido de pertenencia y compromiso'], ['Evaluación', 'valorar lo aprendido y la calidad de la inducción']],
          links: [{ l: 'Manual de inducción al puesto', h: D.induccion.file, ext: 1 }] },
        { id: 'final', t: 'Finalización', d: 'Cierra la ruta con el mensaje de despedida del manual de inducción. Si algo quedó pendiente, vuelve a la etapa correspondiente.', video: { src: 'video/induccion-despedida.mp4', poster: 'img/posters/induccion-despedida.jpg', t: 'Despedida del manual de inducción' } }
      ];
      var done = (NX.storage.get('induction:done', []) || []).filter(function (id) { return S.some(function (s) { return s.id === id; }); });
      var openId = null;

      function nextPending() { for (var i = 0; i < S.length; i++) if (done.indexOf(S[i].id) < 0) return S[i].id; return null; }
      function stageHtml(s, i) {
        var ok = done.indexOf(s.id) > -1, np = nextPending() === s.id, open = openId === s.id, body = '';
        if (open) {
          body += '<p>' + esc(s.d) + '</p>';
          if (s.phases) body += '<ul class="ph-list">' + s.phases.map(function (p) { return '<li><b>' + p[0] + ':</b> ' + esc(p[1]) + '.</li>'; }).join('') + '</ul>';
          if (s.video) body += '<div class="vframe"><video controls preload="none" playsinline poster="' + s.video.poster + '" aria-label="' + esc(s.video.t) + '"><source src="' + s.video.src + '" type="video/mp4">Tu navegador no puede reproducir este video.</video><span class="vspin" aria-hidden="true"></span></div>';
          if (s.links) body += '<p class="route-links">' + s.links.map(function (l) { return '<a class="btn btn-ghost btn-sm" href="' + l.h + '"' + (l.ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l.l) + (l.ext ? '<span class="sr-only"> (PDF, se abre en otra pestaña)</span>' : '') + '</a>'; }).join('') + '</p>';
        }
        return '<li class="stage' + (ok ? ' is-done' : '') + (np ? ' is-next' : '') + '" data-stage="' + s.id + '">' +
          '<span class="stage-dot" aria-hidden="true">' + (ok ? '✓' : (i + 1)) + '</span>' +
          '<div class="stage-card"><div class="stage-top"><h3><button type="button" class="stage-open" aria-expanded="' + open + '" aria-controls="sb-' + s.id + '" data-open="' + s.id + '">' + esc(s.t) + '</button>' + (np ? '<span class="chip-s chip-mint">Siguiente</span>' : '') + '</h3>' +
          '<button type="button" class="stage-check" aria-pressed="' + ok + '" data-check="' + s.id + '"><span aria-hidden="true"></span>' + (ok ? 'Completada' : 'Marcar como completada') + '<span class="sr-only">: ' + esc(s.t) + '</span></button></div>' +
          '<div class="stage-body" id="sb-' + s.id + '"' + (open ? '' : ' hidden') + '>' + body + '</div></div></li>';
      }
      function render(celebrate) {
        var n = done.length, all = n === S.length;
        route.innerHTML =
          '<div class="route-prog"><div class="prog-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + S.length + '" aria-valuenow="' + n + '" aria-label="Progreso de la ruta de inducción"><i style="transform:scaleX(' + (n / S.length).toFixed(3) + ')"></i></div>' +
          '<p class="prog-txt"><b>' + n + ' de ' + S.length + '</b> etapas completadas' + (NX.storage.persistent ? '' : ' (este navegador no puede guardar el avance)') + '</p></div>' +
          (all ? '<div class="congrats" role="status"><canvas class="confetti" aria-hidden="true"></canvas><div class="badge-ring" aria-hidden="true"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34"/><path d="M26 41l10 10 19-22"/></svg></div>' +
            '<h3>¡Felicidades! Completaste la ruta de inducción</h3><p>Ya recorriste todas las etapas: conoces la identidad de NEXORA, su cultura, sus políticas y su reglamento. Puedes volver a consultar cualquier etapa cuando lo necesites.</p></div>' : '') +
          '<ol class="stages">' + S.map(stageHtml).join('') + '</ol>' +
          '<p class="route-foot"><button type="button" class="btn btn-ghost btn-sm" data-reset' + (n ? '' : ' disabled') + '>Reiniciar ruta</button></p>';
        if (all && celebrate) { var cv = route.querySelector('.confetti'); NX.confetti(cv, 3400); }
      }
      route.addEventListener('click', function (e) {
        var o = e.target.closest('[data-open]'), c = e.target.closest('[data-check]'), r = e.target.closest('[data-reset]');
        if (o) { var id = o.getAttribute('data-open'); openId = openId === id ? null : id; render(); var f = route.querySelector('[data-open="' + id + '"]'); if (f) f.focus({ preventScroll: true }); }
        else if (c) {
          var cid = c.getAttribute('data-check'), i = done.indexOf(cid); if (i > -1) done.splice(i, 1); else done.push(cid);
          NX.storage.set('induction:done', done);
          var fin = done.length === S.length && i < 0;
          render(fin); var f2 = route.querySelector('[data-check="' + cid + '"]'); if (f2) f2.focus({ preventScroll: true });
        } else if (r) { done = []; NX.storage.set('induction:done', done); openId = null; render(); NX.toast('Ruta reiniciada'); }
      });
      render();
    }
  });
})(window);
