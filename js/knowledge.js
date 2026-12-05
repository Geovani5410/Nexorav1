/* NEXORA v5 · knowledge.js — página Conocimiento
   Contenido educativo y de sensibilización. No contiene estadísticas ni atribuye datos a fuentes inventadas:
   las definiciones provienen de los glosarios de los manuales de NEXORA o son conceptos generales. */
(function (g) {
  'use strict';
  var NX = g.NX = g.NX || {}; (NX.modules = NX.modules || []).push(function () {
    var doc = document;
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

    /* ================= Cápsulas informativas ================= */
    var CAPS = [
      { t: 'Clima organizacional', tema: 'Diagnóstico', info: 'Percepción que tienen las personas sobre las condiciones, las relaciones interpersonales y el ambiente de su lugar de trabajo.', more: 'Por eso NEXORA propone un diagnóstico del clima organizacional: escuchar cómo se vive el trabajo para identificar necesidades y áreas de oportunidad antes de intervenir.', src: 'Glosario del Reglamento interno de NEXORA' },
      { t: 'Bienestar psicológico', tema: 'Personas', info: 'Estado relacionado con el equilibrio emocional, el funcionamiento personal y la capacidad de afrontar las situaciones cotidianas, incluido el entorno laboral.', more: 'Es el punto de partida de la misión de NEXORA: contribuir al bienestar psicológico de las personas y al fortalecimiento de las organizaciones.', src: 'Glosario del Manual de bienvenida de NEXORA' },
      { t: 'Calidad del servicio', tema: 'Servicio', info: 'Grado en que los servicios ofrecidos cumplen con los estándares establecidos y responden a las necesidades y expectativas de sus usuarios.', more: 'Un mejor clima laboral y relaciones más sanas suelen reflejarse en la atención que las instituciones brindan a sus usuarios; por eso la misión de NEXORA menciona ambos.', src: 'Glosario del Manual de bienvenida de NEXORA' },
      { t: 'Capacitación', tema: 'Desarrollo', info: 'Proceso mediante el cual se desarrollan o fortalecen los conocimientos, habilidades y competencias necesarias para desempeñar una actividad laboral.', more: 'NEXORA propone capacitaciones hechas a la medida, diseñadas a partir de los resultados del diagnóstico y evaluadas de forma continua.', src: 'Glosario del Manual de bienvenida de NEXORA' },
      { t: 'Confidencialidad', tema: 'Ética', info: 'Compromiso de proteger la información privada y evitar que sea divulgada o utilizada sin autorización.', more: 'Es uno de los compromisos que distinguen a NEXORA: los resultados de evaluación y los datos institucionales de cada cliente se resguardan con estricta confidencialidad.', src: 'Glosario del Reglamento interno y Reglamento de conducta de NEXORA' },
      { t: 'Riesgos psicosociales y NOM-035', tema: 'Normatividad', info: 'La NOM-035-STPS-2018 es la norma oficial mexicana sobre factores de riesgo psicosocial en el trabajo: su identificación, análisis y prevención, y la promoción de un entorno organizacional favorable.', more: 'El Reglamento de conducta empresarial de NEXORA indica observar las normas oficiales aplicables al entorno laboral, entre ellas esta norma.', src: 'NOM-035-STPS-2018 y Manual de bienvenida de NEXORA' },
      { t: 'Comunicación asertiva', tema: 'Habilidades', info: 'Expresar ideas, necesidades y desacuerdos con claridad y respeto, sin agredir y sin callar lo importante.', more: 'Ayuda a prevenir conflictos y a que la retroalimentación se reciba como una oportunidad de mejora. Se practica escuchando, describiendo hechos y proponiendo acuerdos.', src: 'Concepto general de psicología organizacional' },
      { t: 'Inducción al puesto', tema: 'Talento', info: 'Proceso que facilita la integración y adaptación de las personas de nuevo ingreso a la organización, favoreciendo su sentido de pertenencia.', more: 'El manual de inducción de NEXORA la organiza en seis fases: socialización, entrenamiento, orientación, alineación, fidelización y evaluación. Puedes recorrerla en la ruta de inducción de Talento.', src: 'Manuales de bienvenida e inducción de NEXORA' }
    ];
    var capsRoot = doc.querySelector('[data-capsules]');
    if (capsRoot) {
      function glyph(i) {
        var pts = [], n = 5 + (i % 3), k;
        for (k = 0; k < n; k++) { var a = (k / n) * 6.2832 + i * 0.7, r = 20 + ((k * 7 + i * 5) % 12); pts.push([50 + Math.cos(a) * r, 36 + Math.sin(a) * r * 0.7]); }
        var l = '', d = '';
        for (k = 0; k < n; k++) { l += '<line x1="' + pts[k][0].toFixed(1) + '" y1="' + pts[k][1].toFixed(1) + '" x2="50" y2="36"/>'; if (k % 2 === 0) l += '<line x1="' + pts[k][0].toFixed(1) + '" y1="' + pts[k][1].toFixed(1) + '" x2="' + pts[(k + 1) % n][0].toFixed(1) + '" y2="' + pts[(k + 1) % n][1].toFixed(1) + '"/>'; d += '<circle cx="' + pts[k][0].toFixed(1) + '" cy="' + pts[k][1].toFixed(1) + '" r="2.6"/>'; }
        return '<svg class="cap-glyph" viewBox="0 0 100 72" aria-hidden="true" focusable="false"><g class="gl">' + l + '</g><g class="gn">' + d + '<circle cx="50" cy="36" r="4.4" class="gc"/></g></svg>';
      }
      capsRoot.innerHTML = CAPS.map(function (c, i) {
        return '<article class="cap reveal" data-delay="' + ((i % 4) * 70) + '">' + glyph(i) +
          '<span class="chip-s">' + esc(c.tema) + '</span><h3>' + esc(c.t) + '</h3><p class="cap-info">' + esc(c.info) + '</p>' +
          '<button type="button" class="cap-more" aria-expanded="false" aria-controls="cap-x' + i + '">Ampliar</button>' +
          '<div class="cap-x" id="cap-x' + i + '" hidden><p>' + esc(c.more) + '</p><p class="cap-src">Fuente: ' + esc(c.src) + '.</p></div></article>';
      }).join('');
      capsRoot.addEventListener('click', function (e) {
        var b = e.target.closest('.cap-more'); if (!b) return;
        var x = doc.getElementById(b.getAttribute('aria-controls')), open = x.hidden;
        x.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false'); b.textContent = open ? 'Reducir' : 'Ampliar'; b.closest('.cap').classList.toggle('is-open', open);
      });
      NX.initReveal(capsRoot); NX.initTilt(capsRoot);
    }

    /* ================= Mitos y realidades ================= */
    var MY = [
      { s: 'El clima laboral depende únicamente de la persona que dirige.', myth: true, why: 'El liderazgo influye, pero el clima se construye entre todas las personas: comunicación, relaciones, condiciones de trabajo, normas claras y participación.' },
      { s: 'Cuidar el bienestar emocional en el trabajo le quita tiempo a lo importante.', myth: true, why: 'El bienestar y la buena comunicación son parte de lo importante. Para NEXORA, el crecimiento de una organización comienza con el bienestar de las personas que la integran.' },
      { s: 'Con una sola capacitación es suficiente para cambiar la forma de trabajar de un equipo.', myth: true, why: 'Los cambios sostenidos requieren seguimiento y evaluación continua para saber si las estrategias están funcionando.' },
      { s: 'La confidencialidad de los resultados de una evaluación psicológica laboral forma parte de la ética profesional.', myth: false, why: 'Proteger la información privada de las personas evaluadas y de las instituciones es un compromiso ético básico, y está en el Reglamento de conducta de NEXORA.' },
      { s: 'Un diagnóstico del clima laboral ayuda a identificar necesidades y áreas de oportunidad antes de intervenir.', myth: false, why: 'Diagnosticar primero permite diseñar acciones acordes con lo que el equipo realmente necesita, en lugar de aplicar soluciones genéricas.' },
      { s: 'Si nadie se queja, el clima laboral es bueno.', myth: true, why: 'La falta de quejas puede significar falta de confianza o de canales seguros para hablar. Conviene preguntar y escuchar de manera periódica.' },
      { s: 'Las normas internas existen solo para castigar.', myth: true, why: 'Las políticas claras funcionan como acuerdos que dan seguridad y una convivencia previsible y justa. Las medidas correctivas son solo una parte.' },
      { s: 'El resultado de una prueba psicométrica, por sí solo, no basta para decidir sobre una persona.', myth: false, why: 'Las pruebas aportan información que se combina con entrevistas, experiencia y otros ejercicios. Por eso la batería de NEXORA incluye distintos tipos de evaluación por puesto.' }
    ];
    var mRoot = doc.querySelector('[data-myths]');
    if (mRoot) {
      var mq = [], mi = 0, mscore = 0;
      function mStart() { mq = shuffle(MY); mi = 0; mscore = 0; mAsk(); }
      function mAsk() {
        var q = mq[mi];
        mRoot.innerHTML = '<div class="myth-card"><div class="prog-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + mq.length + '" aria-valuenow="' + mi + '" aria-label="Progreso"><i style="transform:scaleX(' + (mi / mq.length).toFixed(3) + ')"></i></div>' +
          '<p class="sim-step">Afirmación ' + (mi + 1) + ' de ' + mq.length + '</p><h3 class="myth-s" id="myth-s">' + esc(q.s) + '</h3>' +
          '<div class="myth-btns" role="group" aria-labelledby="myth-s"><button type="button" class="btn btn-outline" data-ans="myth">Mito</button><button type="button" class="btn btn-solid" data-ans="real">Realidad</button></div><div class="myth-fb" data-fb></div></div>';
        if (mi > 0) NX.keepInView(mRoot.firstElementChild);
      }
      mRoot.addEventListener('click', function (e) {
        var a = e.target.closest('[data-ans]'), nx = e.target.closest('[data-mnext]'), rs = e.target.closest('[data-mrestart]');
        if (a) {
          var q = mq[mi], ok = (a.getAttribute('data-ans') === 'myth') === q.myth; if (ok) mscore++;
          mRoot.querySelectorAll('[data-ans]').forEach(function (b) { b.disabled = true; });
          var fb = mRoot.querySelector('[data-fb]');
          fb.className = 'myth-fb show ' + (ok ? 'good' : 'bad');
          fb.innerHTML = '<p class="fb-t">' + (ok ? 'Correcto' : 'No exactamente') + ': es ' + (q.myth ? 'un mito' : 'una realidad') + '.</p><p>' + esc(q.why) + '</p><button type="button" class="btn btn-solid" data-mnext data-focus>' + (mi === mq.length - 1 ? 'Ver resultado' : 'Siguiente') + '</button>';
          fb.querySelector('[data-focus]').focus({ preventScroll: true });
        } else if (nx) {
          mi++;
          if (mi >= mq.length) mRoot.innerHTML = '<div class="myth-card"><div class="prog-bar"><i style="transform:scaleX(1)"></i></div><h3 data-r tabindex="-1">Acertaste ' + mscore + ' de ' + mq.length + '</h3><p>' + (mscore >= mq.length - 1 ? '¡Excelente! Tienes muy claras estas ideas sobre el clima y el bienestar laboral.' : mscore >= Math.ceil(mq.length / 2) ? 'Muy bien. Revisa las cápsulas informativas para reforzar los temas que dudaste.' : 'Buen comienzo. Las cápsulas informativas te ayudarán a repasar estos conceptos.') + '</p><div class="sim-actions"><button type="button" class="btn btn-solid" data-mrestart>Jugar de nuevo</button><a class="btn btn-outline" href="#capsulas">Ir a las cápsulas</a></div></div>', NX.keepInView(mRoot.firstElementChild), mRoot.querySelector('[data-r]').focus({ preventScroll: true });
          else { mAsk(); }
        } else if (rs) mStart();
      });
      mStart();
    }

    /* ================= Quiz ================= */
    var QZ = [
      { q: '¿Qué describe mejor el clima organizacional?', o: ['La percepción de las personas sobre el ambiente, las relaciones y las condiciones de su trabajo', 'El número de personas que trabajan en una empresa', 'El presupuesto anual de una organización', 'El diseño del organigrama'], a: 0, e: 'El clima organizacional es la percepción que tienen las personas sobre su ambiente de trabajo.' },
      { q: 'Un diagnóstico del clima laboral sirve principalmente para…', o: ['Sancionar al personal', 'Identificar necesidades y áreas de oportunidad', 'Reducir el número de áreas', 'Elegir el color del logotipo'], a: 1, e: 'Permite conocer cómo se vive el trabajo para diseñar acciones que respondan a esas necesidades.' },
      { q: 'La confidencialidad consiste en…', o: ['Compartir los resultados con todo el equipo', 'Proteger la información privada y no divulgarla sin autorización', 'Guardar solo los documentos antiguos', 'Evitar hablar con los clientes'], a: 1, e: 'Es el compromiso de proteger la información privada y evitar que se use sin autorización.' },
      { q: 'La NOM-035-STPS-2018 se relaciona con…', o: ['Los factores de riesgo psicosocial en el trabajo', 'El uso de maquinaria pesada', 'El cálculo de la nómina', 'La publicidad de las empresas'], a: 0, e: 'Se refiere a la identificación, análisis y prevención de factores de riesgo psicosocial y a la promoción de un entorno organizacional favorable.' },
      { q: '¿Qué es la capacitación?', o: ['Un permiso para ausentarse', 'Un proceso para desarrollar conocimientos, habilidades y competencias laborales', 'Un tipo de contrato', 'Una evaluación médica'], a: 1, e: 'Es el proceso mediante el cual se fortalecen los conocimientos y competencias necesarias para una actividad laboral.' },
      { q: 'En la inducción de NEXORA, la fase de alineación busca…', o: ['Medir la velocidad de trabajo', 'Armonizar los valores y metas de la persona con la misión y la filosofía de la organización', 'Asignar el horario de comida', 'Revisar la nómina'], a: 1, e: 'La alineación conecta el talento y las metas personales con el propósito de NEXORA.' },
      { q: 'La comunicación asertiva consiste en…', o: ['Imponer la propia opinión', 'Evitar los desacuerdos', 'Expresar ideas y necesidades con claridad y respeto', 'Hablar solo por escrito'], a: 2, e: 'Se trata de decir lo importante con claridad, sin agredir y sin callar.' },
      { q: 'Una intervención psicoeducativa se diseña a partir de…', o: ['Los resultados del diagnóstico', 'Una moda del momento', 'El tamaño del edificio', 'La opinión de una sola persona'], a: 0, e: 'Las intervenciones deben ser acordes con los resultados obtenidos en las evaluaciones.' },
      { q: '¿A qué se refiere el síndrome de burnout?', o: ['A un exceso de vacaciones', 'Al agotamiento asociado con estrés crónico en el trabajo que no se ha logrado manejar', 'A una técnica de comunicación', 'A un tipo de prueba psicométrica'], a: 1, e: 'Es un fenómeno ocupacional ligado al estrés crónico en el trabajo. Si sientes malestar persistente, conviene buscar apoyo profesional.' },
      { q: '¿Qué valor de NEXORA se define como “escuchar y comprender las necesidades de cada persona y organización”?', o: ['Pragmatismo', 'Precisión', 'Empatía', 'Innovación'], a: 2, e: 'Es el valor de Empatía, dentro del grupo de valores de Servicio.' }
    ];
    var qRoot = doc.querySelector('[data-quiz]');
    if (qRoot) {
      var qi = 0, qs = 0, best = NX.storage.get('quiz:best', null);
      function bestTxt() { return best ? '<p class="quiz-best">Tu mejor resultado: <b>' + best.score + ' de ' + best.total + '</b></p>' : ''; }
      function qIntro() {
        qRoot.innerHTML = '<div class="quiz-card"><h3>Pon a prueba lo que sabes</h3><p>' + QZ.length + ' preguntas de opción múltiple sobre psicología organizacional. Verás la explicación después de cada respuesta.</p>' + bestTxt() + '<button type="button" class="btn btn-solid" data-qstart data-focus>Comenzar quiz</button></div>';
      }
      function qAsk() {
        var q = QZ[qi];
        qRoot.innerHTML = '<div class="quiz-card"><div class="prog-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + QZ.length + '" aria-valuenow="' + qi + '" aria-label="Progreso del quiz"><i style="transform:scaleX(' + (qi / QZ.length).toFixed(3) + ')"></i></div>' +
          '<p class="sim-step">Pregunta ' + (qi + 1) + ' de ' + QZ.length + ' <span class="sim-phase">Puntos: ' + qs + '</span></p>' +
          '<fieldset class="q-set"><legend class="quiz-q">' + esc(q.q) + '</legend>' +
          q.o.map(function (t, i) { return '<label class="q-opt"><input type="radio" name="qopt" value="' + i + '"><span>' + esc(t) + '</span></label>'; }).join('') + '</fieldset>' +
          '<div class="q-fb" data-qfb></div><div class="sim-actions"><button type="button" class="btn btn-solid" data-qcheck disabled>Responder</button></div></div>';
        if (qi > 0) NX.keepInView(qRoot.firstElementChild); var first = qRoot.querySelector('input'); if (first) first.focus({ preventScroll: true });
      }
      function qEnd() {
        if (!best || qs > best.score) { best = { score: qs, total: QZ.length }; NX.storage.set('quiz:best', best); }
        var tier = qs >= 9 ? ['¡Excelente!', 'Dominas los conceptos básicos de psicología organizacional.'] : qs >= 7 ? ['¡Muy bien!', 'Tienes una base sólida. Refuerza los temas que fallaste con las cápsulas.'] : qs >= 5 ? ['Vas bien', 'Repasa las cápsulas informativas y vuelve a intentarlo.'] : ['Sigue practicando', 'Empieza por las cápsulas informativas y por el manual de bienvenida de NEXORA.'];
        qRoot.innerHTML = '<div class="quiz-card"><div class="prog-bar"><i style="transform:scaleX(1)"></i></div><div class="quiz-score" role="status"><b>' + qs + '</b><span>de ' + QZ.length + '</span></div><h3 data-r tabindex="-1">' + tier[0] + '</h3><p>' + tier[1] + '</p>' + bestTxt() +
          '<h4>Recomendaciones</h4><ul class="sim-points"><li>Revisa las <a href="#capsulas">cápsulas informativas</a>.</li><li>Consulta el <a href="talento.html#manuales">manual de bienvenida</a> y los glosarios de los documentos.</li><li>Explora el <a href="#mapa">mapa emocional</a> para reflexionar sobre el clima de un equipo.</li></ul>' +
          '<div class="sim-actions"><button type="button" class="btn btn-solid" data-qstart>Intentar de nuevo</button></div></div>';
        NX.keepInView(qRoot.firstElementChild); qRoot.querySelector('[data-r]').focus({ preventScroll: true });
      }
      qRoot.addEventListener('change', function (e) { if (e.target.name === 'qopt') qRoot.querySelector('[data-qcheck]').disabled = false; });
      qRoot.addEventListener('click', function (e) {
        if (e.target.closest('[data-qstart]')) { qi = 0; qs = 0; qAsk(); }
        else if (e.target.closest('[data-qcheck]')) {
          var q = QZ[qi], pick = qRoot.querySelector('input:checked'); if (!pick) return;
          var ok = +pick.value === q.a; if (ok) qs++;
          qRoot.querySelectorAll('.q-opt').forEach(function (l, i) { var inp = l.querySelector('input'); inp.disabled = true; if (i === q.a) { l.classList.add('is-right'); l.insertAdjacentHTML('beforeend', '<em class="q-mark">Respuesta correcta</em>'); } else if (inp.checked) { l.classList.add('is-wrong'); l.insertAdjacentHTML('beforeend', '<em class="q-mark">Tu respuesta</em>'); } });
          var fb = qRoot.querySelector('[data-qfb]'); fb.className = 'q-fb show ' + (ok ? 'good' : 'bad');
          fb.innerHTML = '<p class="fb-t">' + (ok ? '¡Correcto!' : 'Casi.') + '</p><p>' + esc(q.e) + '</p>';
          var act = qRoot.querySelector('.sim-actions'); act.innerHTML = '<button type="button" class="btn btn-solid" data-qnext data-focus>' + (qi === QZ.length - 1 ? 'Ver resultado' : 'Siguiente pregunta') + '</button>';
          act.querySelector('[data-focus]').focus({ preventScroll: true });
        } else if (e.target.closest('[data-qnext]')) { qi++; if (qi >= QZ.length) qEnd(); else qAsk(); }
      });
      qIntro();
    }

    /* ================= Mapa emocional ================= */
    var DIMS = [
      { id: 'motivacion', n: 'Motivación', pos: true, c: '#E8B84F', what: 'La energía y el interés con que las personas se involucran en su trabajo. Se relaciona con el sentido de propósito, el reconocimiento, la autonomía y las oportunidades de aprender.',
        lo: ['Conversar con cada persona sobre sus intereses y metas.', 'Reconocer los logros de forma específica y oportuna.', 'Aclarar cómo aporta cada tarea al objetivo común.'], mid: ['Mantener espacios de retroalimentación frecuentes.', 'Ofrecer pequeños retos de aprendizaje.', 'Celebrar los avances del equipo.'], hi: ['Sostener el reconocimiento y la claridad de metas.', 'Cuidar que el entusiasmo no se convierta en sobrecarga.', 'Compartir lo que funciona con otros equipos.'] },
      { id: 'estres', n: 'Estrés', pos: false, c: '#E58A8A', what: 'Respuesta del cuerpo y la mente ante demandas que se perciben como mayores que los recursos disponibles. En dosis breves es normal; sostenido puede afectar la salud y el desempeño.',
        lo: ['Mantener una distribución equilibrada de tareas.', 'Conservar pausas y descansos regulares.', 'Seguir hablando con apertura de la carga de trabajo.'], mid: ['Revisar prioridades y plazos con el equipo.', 'Promover pausas breves durante la jornada.', 'Abrir espacios para hablar de la presión sin juicio.'], hi: ['Revisar cargas de trabajo y redistribuir cuando sea posible.', 'Proteger los tiempos de descanso y desconexión.', 'Si el malestar es persistente, orientar a buscar apoyo profesional.'] },
      { id: 'comunicacion', n: 'Comunicación', pos: true, c: '#82BFAA', what: 'El intercambio claro y oportuno de información, ideas y retroalimentación entre las personas y entre las áreas.',
        lo: ['Definir canales claros para cada tipo de información.', 'Realizar reuniones breves y con objetivo.', 'Practicar la escucha activa antes de responder.'], mid: ['Confirmar que los mensajes importantes se entendieron.', 'Dar retroalimentación basada en hechos.', 'Compartir los acuerdos por escrito.'], hi: ['Mantener la transparencia en las decisiones.', 'Pedir retroalimentación sobre cómo se comunica el equipo.', 'Documentar las buenas prácticas.'] },
      { id: 'confianza', n: 'Confianza', pos: true, c: '#A58BE0', what: 'La creencia de que las demás personas actuarán con integridad y buena intención. Permite pedir ayuda, reconocer errores y proponer ideas.',
        lo: ['Cumplir los compromisos pequeños de forma constante.', 'Reconocer los errores sin buscar culpables.', 'Respetar la confidencialidad de lo que se comparte.'], mid: ['Ser coherente entre lo que se dice y lo que se hace.', 'Delegar con claridad y dar autonomía.', 'Agradecer la honestidad.'], hi: ['Seguir cuidando la coherencia y la transparencia.', 'Incluir a las personas nuevas en la cultura de confianza.', 'Mantener canales seguros para opinar.'] },
      { id: 'colaboracion', n: 'Colaboración', pos: true, c: '#6FA8DC', what: 'El trabajo conjunto para lograr metas compartidas, aprovechando las capacidades complementarias de cada persona.',
        lo: ['Definir metas y roles compartidos.', 'Crear espacios para que las áreas se conozcan.', 'Reconocer también los logros colectivos.'], mid: ['Programar proyectos que integren a varias áreas.', 'Rotar responsabilidades de coordinación.', 'Compartir el conocimiento entre personas.'], hi: ['Mantener la diversidad de perspectivas en las decisiones.', 'Evaluar de manera periódica cómo se trabaja en equipo.', 'Apoyar a quienes se integran al equipo.'] },
      { id: 'bienestar', n: 'Bienestar', pos: true, c: '#9AD6B6', what: 'El equilibrio entre la salud física y emocional, las relaciones y las condiciones de trabajo que permiten funcionar y sentirse bien.',
        lo: ['Revisar las condiciones del espacio y los horarios.', 'Fomentar pausas, movimiento y descanso.', 'Informar sobre apoyos profesionales disponibles.'], mid: ['Organizar actividades de convivencia voluntarias.', 'Respetar los tiempos de descanso.', 'Escuchar sugerencias del equipo.'], hi: ['Mantener las prácticas que funcionan.', 'Medir con regularidad el clima del equipo.', 'Cuidar a las personas en periodos de alta demanda.'] }
    ];
    var LEVELS = ['Muy baja', 'Baja', 'Media', 'Alta', 'Muy alta'];
    var eRoot = doc.querySelector('[data-emotional]');
    if (eRoot) {
      var cur = 0, lvl = 3;
      eRoot.innerHTML = '<div class="emo-grid"><div class="emo-dims" role="group" aria-label="Dimensiones del equipo">' +
        DIMS.map(function (d, i) { return '<button type="button" class="emo-dim" data-dim="' + i + '" aria-pressed="' + (i === 0) + '" style="--dc:' + d.c + '"><i aria-hidden="true"></i>' + d.n + '</button>'; }).join('') +
        '</div><div class="emo-vis"><canvas aria-hidden="true"></canvas><p class="emo-cap" data-cap></p></div>' +
        '<div class="emo-info" aria-live="polite"><h3 data-t></h3><p data-what></p>' +
        '<div class="emo-range"><label for="emo-r"><span data-rl>Intensidad que percibes</span>: <b data-lv></b></label><input id="emo-r" type="range" min="1" max="5" step="1" value="3"><div class="emo-ticks" aria-hidden="true"><span>Muy baja</span><span>Muy alta</span></div></div>' +
        '<h4 data-rt>Recomendaciones generales</h4><ul class="sim-points" data-recs></ul>' +
        '<p class="note">Ejercicio de reflexión: no mide a personas reales, no guarda tus respuestas y no sustituye una evaluación profesional.</p></div></div>';
      var cv = eRoot.querySelector('canvas'), ctx = cv.getContext('2d'), range = eRoot.querySelector('#emo-r'), W = 0, H = 0, st = null, raf = 0, vis = false, t0 = 0;
      function R(a, b) { return a + Math.random() * (b - a); }
      function L() { return (lvl - 1) / 4; }
      function init() {
        var d = DIMS[cur].id, n = 0, i; st = { t: 0, p: [] };
        if (d === 'motivacion') { for (i = 0; i < 46; i++) st.p.push({ x: R(0, 1), y: R(0, 1), v: R(.04, .12), s: R(1, 3), ph: R(0, 6.28) }); }
        else if (d === 'estres' || d === 'colaboracion') { for (i = 0; i < 9; i++) st.p.push({ a: i / 9 * 6.2832, r: R(.25, .38), ph: R(0, 6.28), ox: R(-1, 1), oy: R(-1, 1) }); }
        else if (d === 'comunicacion' || d === 'confianza') { for (i = 0; i < 7; i++) st.p.push({ a: i / 7 * 6.2832 }); st.m = []; }
      }
      function draw(now) {
        var dt = st.last ? Math.min((now - st.last) / 1000, .05) : .016; st.last = now; st.t += dt; var t = st.t, l = L(), c = DIMS[cur].c, d = DIMS[cur].id, i, j, p;
        ctx.clearRect(0, 0, W, H); var cx = W / 2, cy = H / 2, m = Math.min(W, H);
        ctx.lineWidth = 1.5; ctx.fillStyle = c; ctx.strokeStyle = c;
        if (d === 'motivacion') {
          for (i = 0; i < st.p.length; i++) { p = st.p[i]; p.y -= p.v * (.3 + l) * dt * 2.2; if (p.y < -.05) { p.y = 1.05; p.x = R(0, 1); }
            var vis2 = i / st.p.length < (.25 + l * .75); if (!vis2) continue;
            ctx.globalAlpha = (.25 + .6 * l) * (.6 + .4 * Math.sin(t * 3 + p.ph)); ctx.beginPath(); ctx.arc(p.x * W + Math.sin(t + p.ph) * 8, p.y * H, p.s * (1 + l), 0, 6.2832); ctx.fill(); }
          ctx.globalAlpha = .35 + .5 * l; ctx.beginPath(); ctx.arc(cx, H * .78, m * (.06 + .1 * l), 0, 6.2832); ctx.fill();
          ctx.globalAlpha = .12 + .2 * l; ctx.beginPath(); ctx.arc(cx, H * .78, m * (.14 + .2 * l), 0, 6.2832); ctx.fill();
        } else if (d === 'estres') {
          var amp = 3 + l * 22, pts = [];
          for (i = 0; i < st.p.length; i++) { p = st.p[i]; pts.push([cx + Math.cos(p.a) * m * p.r * 1.3 + Math.sin(t * (2 + l * 9) + p.ph) * amp * p.ox, cy + Math.sin(p.a) * m * p.r + Math.cos(t * (2.4 + l * 9) + p.ph) * amp * p.oy]); }
          ctx.globalAlpha = .3 + .5 * l; for (i = 0; i < pts.length; i++) for (j = i + 1; j < pts.length; j++) { if ((i + j) % 3) continue; ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke(); }
          ctx.globalAlpha = .9; for (i = 0; i < pts.length; i++) { ctx.beginPath(); ctx.arc(pts[i][0], pts[i][1], 4, 0, 6.2832); ctx.fill(); }
        } else if (d === 'comunicacion') {
          var nn = st.p.length, pts2 = st.p.map(function (q) { return [cx + Math.cos(q.a + t * .08) * m * .34 * 1.3, cy + Math.sin(q.a + t * .08) * m * .34]; });
          ctx.globalAlpha = .2 + .3 * l; ctx.setLineDash(l < .4 ? [4, 8] : []);
          for (i = 0; i < nn; i++) { j = (i + 1) % nn; ctx.beginPath(); ctx.moveTo(pts2[i][0], pts2[i][1]); ctx.lineTo(pts2[j][0], pts2[j][1]); ctx.stroke(); var k = (i + 3) % nn; if (l > .3) { ctx.beginPath(); ctx.moveTo(pts2[i][0], pts2[i][1]); ctx.lineTo(pts2[k][0], pts2[k][1]); ctx.stroke(); } }
          ctx.setLineDash([]);
          if (Math.random() < dt * (1 + l * 9)) { var a1 = Math.floor(Math.random() * nn); st.m.push({ a: a1, b: (a1 + 1 + Math.floor(Math.random() * 3)) % nn, f: 0 }); }
          st.m = st.m.filter(function (q) { q.f += dt * .8; return q.f < 1; });
          ctx.globalAlpha = 1; st.m.forEach(function (q) { var A = pts2[q.a], B = pts2[q.b]; ctx.beginPath(); ctx.arc(A[0] + (B[0] - A[0]) * q.f, A[1] + (B[1] - A[1]) * q.f, 4, 0, 6.2832); ctx.fill(); });
          pts2.forEach(function (q) { ctx.globalAlpha = .9; ctx.beginPath(); ctx.arc(q[0], q[1], 5, 0, 6.2832); ctx.fill(); });
        } else if (d === 'confianza') {
          var sp = 1 - l * .55, nn2 = st.p.length, q2 = st.p.map(function (q) { return [cx + Math.cos(q.a) * m * .36 * sp * 1.3, cy + Math.sin(q.a) * m * .36 * sp]; });
          ctx.lineWidth = .8 + l * 4; ctx.globalAlpha = .2 + .6 * l; ctx.setLineDash(l < .35 ? [2, 10] : []);
          for (i = 0; i < nn2; i++) for (j = i + 1; j < nn2; j++) { if (l < .6 && (i + j) % 2) continue; ctx.beginPath(); ctx.moveTo(q2[i][0], q2[i][1]); ctx.lineTo(q2[j][0], q2[j][1]); ctx.stroke(); }
          ctx.setLineDash([]); ctx.lineWidth = 1.5; ctx.globalAlpha = 1; q2.forEach(function (q) { ctx.beginPath(); ctx.arc(q[0], q[1], 5 + l * 2, 0, 6.2832); ctx.fill(); });
          ctx.globalAlpha = .15 + .35 * l * (.7 + .3 * Math.sin(t * 2)); ctx.beginPath(); ctx.arc(cx, cy, m * .12 * (1 + l), 0, 6.2832); ctx.fill();
        } else if (d === 'colaboracion') {
          var spread = 1 - l * .85, pts3 = [];
          for (i = 0; i < st.p.length; i++) { p = st.p[i]; var rr = m * (.1 + .28 * spread * (.6 + p.r)), aa = p.a + t * (.15 + l * .35) * (i % 2 ? 1 : -1) * (l > .5 ? 1 : .3);
            pts3.push([cx + Math.cos(aa) * rr * 1.25 + Math.sin(t + p.ph) * 6 * spread, cy + Math.sin(aa) * rr + Math.cos(t + p.ph) * 6 * spread]); }
          ctx.globalAlpha = .15 + .6 * l; for (i = 0; i < pts3.length; i++) { j = (i + 1) % pts3.length; ctx.beginPath(); ctx.moveTo(pts3[i][0], pts3[i][1]); ctx.lineTo(pts3[j][0], pts3[j][1]); ctx.stroke(); if (l > .5) { ctx.beginPath(); ctx.moveTo(pts3[i][0], pts3[i][1]); ctx.lineTo(cx, cy); ctx.stroke(); } }
          ctx.globalAlpha = .95; pts3.forEach(function (q) { ctx.beginPath(); ctx.arc(q[0], q[1], 5, 0, 6.2832); ctx.fill(); });
          ctx.globalAlpha = .2 + .5 * l; ctx.beginPath(); ctx.arc(cx, cy, 6 + l * 8, 0, 6.2832); ctx.fill();
        } else {
          var breath = .5 + .5 * Math.sin(t * (1.2 + l * .4)), base = m * (.1 + .12 * l);
          for (i = 4; i >= 0; i--) { ctx.globalAlpha = (.08 + .22 * l) * (1 - i / 5) + .03; ctx.beginPath(); ctx.arc(cx, cy, base + i * m * .06 * (1 + .5 * l) + breath * m * .03 * (1 + l), 0, 6.2832); ctx.fill(); }
          ctx.globalAlpha = .4 + .5 * l; var leaves = 3 + Math.round(l * 5);
          for (i = 0; i < leaves; i++) { var ang = i / leaves * 6.2832 + t * .1; ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.beginPath(); ctx.ellipse(base + m * .12 * (1 + l), 0, m * (.05 + .05 * l), m * .022, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
        }
        ctx.globalAlpha = 1;
      }
      function loop(now) { if (!raf) return; draw(now); raf = requestAnimationFrame(loop); }
      function sync() {
        var run = vis && !doc.hidden && !NX.reduced();
        if (run && !raf) { st.last = 0; raf = requestAnimationFrame(loop); } else if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
        if (!run) { if (W) draw(performance.now()); }
      }
      function size() { var r = cv.getBoundingClientRect(), dpr = Math.min(g.devicePixelRatio || 1, 2); W = r.width; H = r.height; if (!W) return; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (st) draw(performance.now()); }
      function text() {
        var d = DIMS[cur], b = L() < .35 ? 'lo' : L() > .7 ? 'hi' : 'mid';
        eRoot.querySelector('[data-t]').textContent = d.n; eRoot.querySelector('[data-what]').textContent = d.what;
        eRoot.querySelector('[data-lv]').textContent = LEVELS[lvl - 1]; range.setAttribute('aria-valuetext', LEVELS[lvl - 1] + ', ' + lvl + ' de 5');
        eRoot.querySelector('[data-rl]').textContent = d.pos ? 'Qué tan presente está en el equipo' : 'Qué tanta tensión percibe el equipo';
        eRoot.querySelector('[data-rt]').textContent = b === 'mid' ? 'Recomendaciones para seguir avanzando' : d.pos ? (b === 'lo' ? 'Recomendaciones para fortalecerla' : 'Recomendaciones para sostenerla') : (b === 'lo' ? 'Recomendaciones para sostener el equilibrio' : 'Recomendaciones para reducirla');
        var recs = d[b];
        eRoot.querySelector('[data-recs]').innerHTML = recs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
        var caps = { motivacion: 'Chispas que suben: a mayor motivación, más energía.', estres: 'Los nodos vibran: a mayor tensión, más inestabilidad.', comunicacion: 'Mensajes que viajan entre personas; las líneas punteadas son canales débiles.', confianza: 'Las conexiones se vuelven firmes cuando hay confianza.', colaboracion: 'Las personas se acercan y forman una estructura común.', bienestar: 'Ondas que respiran: el bienestar crece en ritmo y calma.' };
        eRoot.querySelector('[data-cap]').textContent = caps[d.id];
        eRoot.style.setProperty('--dc', d.c);
      }
      eRoot.addEventListener('click', function (e) {
        var b = e.target.closest('[data-dim]'); if (!b) return;
        cur = +b.getAttribute('data-dim'); eRoot.querySelectorAll('[data-dim]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        init(); text(); if (!raf) draw(performance.now());
      });
      range.addEventListener('input', function () { lvl = +range.value; text(); if (!raf) draw(performance.now()); });
      init(); text(); size();
      if (g.ResizeObserver) new ResizeObserver(size).observe(cv);
      if (g.IntersectionObserver) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; sync(); }, { threshold: .05 }).observe(cv); else { vis = true; sync(); }
      doc.addEventListener('visibilitychange', sync);
    }
  });
})(window);
