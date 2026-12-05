/* NEXORA v5 · assistant.js — NEXA, asistente virtual
   Funciona SIN claves API y SIN backend: responde con una base de conocimiento local (KB).
   ─ Para AMPLIAR sus respuestas: agrega un objeto a NX.nexa.kb (ver estructura en KB más abajo).
   ─ Para CONECTAR una IA después: NX.nexa.registerProvider({ name, priority, ask(query, ctx) }).
     ask() devuelve (o promete) { text, links?, chips? }; si devuelve null, se pasa al siguiente proveedor
     y, al final, a la KB local. Nunca pongas claves API en el navegador: usa tu propio servidor intermedio. */
(function (g) {
  'use strict';
  var NX = g.NX = g.NX || {};
  var doc = document, D = NX.data, C = D.contact;

  /* ---------------------------------------------------------------- utilidades de texto */
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ\s]/g, ' ').replace(/\s+/g, ' ').trim(); }
  var STOP = {}; 'de la el en y a los las un una por para con me mi se del al lo como cual cuales quiero puedo que es son hay tiene tienen sobre mas muy su sus te tu si no ya o u le les nos'.split(' ').forEach(function (w) { STOP[w] = 1; });
  function toks(s) { return norm(s).split(' ').filter(function (w) { return w && !STOP[w]; }); }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    var i, j, prev = [], cur;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) { cur = [i]; for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
    return prev[b.length];
  }

  /* ---------------------------------------------------------------- base de conocimiento
     { id, k: [palabras o frases clave], a: 'respuesta' (usa \n para párrafos y “• ” para listas),
       links: [{l:'texto', h:'ruta'}], chips: ['preguntas sugeridas'] }  */
  var vals = D.values.map(function (g2) { return g2.group + ': ' + g2.items.map(function (i) { return i.name; }).join(', '); });
  var areaNames = D.org.areas.map(function (a) { return a.name; });
  var st = D.orgStats ? D.orgStats() : { areas: 5, departments: 8, offices: 26 };
  var v1 = D.vacancies[0];
  var KB = [
    { id: 'saludo', k: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches', 'hey', 'saludos', 'que tal'], a: '¡Hola! Soy NEXA, la asistente virtual de NEXORA. Puedo contarte qué es NEXORA, explicarte su misión, visión y valores, orientarte hacia las vacantes y los documentos, o darte los datos de contacto. ¿Qué te gustaría saber?', chips: ['¿Qué es NEXORA?', 'Vacantes', 'Documentos', 'Contacto'] },
    { id: 'ayuda', k: ['ayuda', 'que puedes hacer', 'que haces', 'opciones', 'menu', 'temas', 'en que me ayudas', 'como funcionas'], a: 'Puedo ayudarte con estos temas:\n• Qué es NEXORA y sus servicios\n• Misión, visión, filosofía, cultura y valores\n• Organigrama, áreas y departamentos\n• Vacantes, entrevista e inducción\n• Manuales, reglamento y políticas\n• Cápsulas, quiz y mapa emocional\n• Contacto y tarjeta digital\nEscribe tu pregunta o toca una sugerencia.', chips: ['¿Qué es NEXORA?', 'Servicios', 'Vacantes', 'Contacto'] },
    { id: 'yo', k: ['quien eres', 'que eres', 'eres una ia', 'eres un robot', 'eres humana', 'eres inteligencia artificial', 'como te llamas', 'tu nombre', 'nexa'], a: 'Soy NEXA, la asistente virtual de este sitio. Respondo con información preparada a partir de los documentos de NEXORA; no soy una persona ni un modelo de inteligencia artificial conectado a internet. Si no tengo la respuesta, te indico cómo contactar al equipo.', chips: ['¿Qué puedes hacer?', 'Contacto'] },
    { id: 'quienes', k: ['que es nexora', 'quienes son', 'quienes somos', 'de que trata', 'a que se dedica', 'a que se dedican', 'consultoria', 'empresa', 'nosotros', 'presentacion', 'acerca'], a: D.texts.quienes + ' A través de servicios de evaluación psicológica laboral, diagnóstico del clima organizacional e intervenciones psicoeducativas busca promover ambientes de trabajo saludables.\n' + D.texts.estado, links: [{ l: 'Descubre NEXORA', h: 'nosotros.html#tour' }], chips: ['Servicios', 'Misión', 'Visión', 'Valores'] },
    { id: 'servicios', k: ['servicios', 'servicio', 'que ofrecen', 'que ofrece', 'que hacen', 'ofrecen', 'productos', 'evaluacion psicologica', 'diagnostico', 'intervencion', 'capacitacion', 'talleres'], a: 'Los servicios que NEXORA se propone ofrecer a instituciones públicas y privadas de Oaxaca son:\n' + D.services.map(function (s) { return '• ' + s.name; }).join('\n') + '\nPara conocer condiciones o solicitar información escribe al equipo.', links: [{ l: 'Ver servicios', h: 'index.html#servicios' }, { l: 'Contacto', h: 'contacto.html' }], chips: ['Contacto', 'Misión'] },
    { id: 'mision', k: ['mision'], a: 'Misión: ' + D.texts.mision, links: [{ l: 'Misión y visión', h: 'nosotros.html#mision-vision' }], chips: ['Visión', 'Valores', 'Filosofía'] },
    { id: 'vision', k: ['vision'], a: 'Visión: ' + D.texts.vision, links: [{ l: 'Misión y visión', h: 'nosotros.html#mision-vision' }], chips: ['Misión', 'Valores'] },
    { id: 'filosofia', k: ['filosofia'], a: 'Filosofía: ' + D.texts.filosofia, links: [{ l: 'Filosofía', h: 'nosotros.html#filosofia' }], chips: ['Misión', 'Cultura'] },
    { id: 'objetivo', k: ['objetivo', 'objetivos', 'meta', 'proposito', 'para que existe'], a: 'Objetivo general: ' + D.texts.objetivo, links: [{ l: 'Objetivos', h: 'nosotros.html#objetivos' }], chips: ['Misión', 'Visión'] },
    { id: 'valores', k: ['valores', 'valor', 'principios', 'etica', 'respeto', 'empatia', 'compromiso'], a: 'Los valores de NEXORA se agrupan así:\n' + vals.map(function (v) { return '• ' + v; }).join('\n') + '\nEn el sitio puedes abrir cada valor para leer su significado.', links: [{ l: 'Valores organizacionales', h: 'index.html#valores' }], chips: ['Cultura', 'Misión'] },
    { id: 'cultura', k: ['cultura', 'cultura organizacional', 'ambiente laboral', 'clima de nexora'], a: D.texts.cultura, links: [{ l: 'Cultura', h: 'nosotros.html#cultura' }], chips: ['Valores', 'Filosofía'] },
    { id: 'historia', k: ['historia', 'origen', 'como surgio', 'como nacio', 'antecedentes', 'fundacion', 'fundadores', 'cuando se fundo'], a: 'NEXORA surge como una propuesta enfocada en aplicar la psicología al ámbito laboral y organizacional. Durante su etapa de planeación estableció sus bases teóricas y su orientación profesional, y hoy se encuentra en diseño y consolidación de su propuesta institucional. Está integrada por cuatro miembros fundadores.', links: [{ l: 'Historia', h: 'nosotros.html#historia' }], chips: ['Misión', 'Organigrama'] },
    { id: 'logo', k: ['logo', 'logotipo', 'colores', 'color', 'slogan', 'lema', 'significado del logo', 'morado', 'imagen'], a: 'El slogan es “' + C.slogan + '”, y en el sitio también aparece “' + C.tagline + '”. El logotipo (un cerebro con una hoja) representa la conexión y la evolución, y pone a las personas en el centro del desarrollo de las organizaciones. Sus colores: morado (sabiduría y confianza), lila (calma y empatía), azul (estabilidad y claridad) y verde (crecimiento y equilibrio).', links: [{ l: 'Slogan y logotipo', h: 'nosotros.html#logo' }], chips: ['Valores', 'Cultura'] },
    { id: 'org', k: ['organigrama', 'estructura', 'areas', 'departamentos', 'oficinas', 'jerarquia', 'puestos', 'ceo', 'director', 'direccion general', 'quien dirige'], a: 'La estructura de NEXORA tiene Dirección general (CEO) con un asistente ejecutivo y ' + st.areas + ' áreas:\n' + areaNames.map(function (n) { return '• ' + n; }).join('\n') + '\nEn total: ' + st.departments + ' departamentos y ' + st.offices + ' oficinas. En el organigrama interactivo puedes seleccionar cada elemento para ver su objetivo y funciones.', links: [{ l: 'Organigrama interactivo', h: 'nosotros.html#organigrama' }], chips: ['Área legal', 'Capital humano', 'Contacto'] },
    { id: 'vacantes', k: ['vacante', 'vacantes', 'empleo', 'trabajo', 'convocatoria', 'postular', 'postulacion', 'contratando', 'buscan', 'requisitos', 'cv', 'curriculum para', 'asistente ejecutivo', 'oficina de psicologia organizacional', 'sueldo', 'prestaciones'], a: 'Hay ' + D.vacancies.length + ' convocatorias publicadas:\n• ' + v1.title + ' (' + v1.mode.replace(/\.$/, '') + '). Perfil: ' + v1.profile[0].replace(/\.$/, '') + '; ' + v1.profile[4].toLowerCase().replace(/\.$/, '') + '.\n• Oficina de Psicología Organizacional: sus requisitos se explican en el video de la convocatoria.\n' + v1.apply, links: [{ l: 'Portal de vacantes', h: 'talento.html#convocatoria' }, { l: 'Flyer (PDF)', h: D.docs.flyer.file }], chips: ['Entrevista', 'Batería de pruebas', 'Contacto'] },
    { id: 'entrevista', k: ['entrevista', 'entrevistas', 'simulador', 'practicar', 'preguntas de entrevista', 'preparar entrevista'], a: 'En Talento hay un simulador de entrevista laboral: respondes 10 preguntas basadas en los instrumentos de entrevista de NEXORA, avanzas a tu ritmo y al final revisas tus respuestas con recomendaciones generales. Es un ejercicio educativo, no una evaluación profesional ni un diagnóstico psicológico, y tus respuestas no se guardan.', links: [{ l: 'Simulador de entrevista', h: 'talento.html#simulador' }, { l: 'Instrumentos de entrevistas (PDF)', h: D.docs.entrevistas.file }], chips: ['Vacantes', 'Batería de pruebas'] },
    { id: 'pruebas', k: ['bateria', 'pruebas', 'psicometricas', 'psicometrica', 'test', 'tests', 'examenes', 'evaluaciones'], a: D.docs.bateria.text + ' Incluye propuestas para asistente ejecutivo, psicología organizacional, talleristas, relaciones públicas, abogados laborales, y capacitación y desarrollo humano.', links: [{ l: 'Batería (PDF)', h: D.docs.bateria.file }, { l: 'Ver en Talento', h: 'talento.html#pruebas' }], chips: ['Entrevista', 'Vacantes'] },
    { id: 'induccion', k: ['induccion', 'inducir', 'onboarding', 'nuevo ingreso', 'ruta de induccion', 'primer dia', 'incorporacion', 'bienvenida al puesto'], a: 'La ruta de inducción de Talento tiene 7 etapas: Bienvenida, Conoce NEXORA, Cultura organizacional, Políticas empresariales, Reglamento interno, Manuales y Finalización. Marca cada etapa al terminarla; tu avance se guarda en tu dispositivo y al final verás una pantalla de felicitación.', links: [{ l: 'Ruta de inducción', h: 'talento.html#induccion' }, { l: 'Manual de inducción (PDF)', h: D.docs.induccion.file }], chips: ['Documentos', 'Reglamento'] },
    { id: 'docs', k: ['documentos', 'documento', 'manuales', 'manual', 'pdf', 'descargar', 'archivos'], a: 'Los documentos disponibles en Talento son:\n• Manual de bienvenida\n• Manual de inducción al puesto de trabajo\n• Manual de políticas empresariales\n• Reglamento interno de trabajo\n• Instrumentos de entrevistas\n• Batería de pruebas psicométricas\n• Flyer de la convocatoria de asistente ejecutivo\nPuedes verlos en línea o descargarlos en PDF.', links: [{ l: 'Manuales y documentos', h: 'talento.html#manuales' }], chips: ['Reglamento', 'Políticas', 'Inducción'] },
    { id: 'reglamento', k: ['reglamento', 'reglamento interno', 'derechos y obligaciones', 'sanciones', 'jornada', 'horario de trabajo', 'vacaciones', 'periodo de prueba', 'prohibiciones'], a: D.docs.reglamento.title + ': ' + D.docs.reglamento.text + ' También existe un Reglamento de conducta empresarial dentro del Manual de bienvenida.', links: [{ l: 'Reglamento (PDF)', h: D.docs.reglamento.file }], chips: ['Políticas', 'Documentos'] },
    { id: 'politicas', k: ['politicas', 'politica', 'proteccion de datos', 'datos personales', 'privacidad', 'seguridad y salud'], a: D.docs.politicas.title + ': ' + D.docs.politicas.text, links: [{ l: 'Políticas (PDF)', h: D.docs.politicas.file }], chips: ['Reglamento', 'Documentos'] },
    { id: 'bienvenida', k: ['manual de bienvenida', 'identidad corporativa', 'vestimenta', 'codigo de vestimenta', 'como vestir', 'reglamento de conducta', 'conducta'], a: D.docs.bienvenida.title + ': ' + D.docs.bienvenida.text + ' Sobre la vestimenta, el manual distingue la modalidad formal (juntas, propuestas, convenios y visitas a instituciones) y la informal tipo business casual (trabajo interno); ante la duda se recomienda la formal.', links: [{ l: 'Manual de bienvenida (PDF)', h: D.docs.bienvenida.file }], chips: ['Inducción', 'Reglamento'] },
    { id: 'videos', k: ['video', 'videos', 'ver video', 'despedida', 'bienvenida video'], a: 'En Talento encuentras los videos de bienvenida y despedida, los videos del manual de inducción, el video de la vacante de Oficina de Psicología Organizacional y los videos currículum del equipo. Se cargan solo cuando los reproduces para cuidar tu consumo de datos.', links: [{ l: 'Videos', h: 'talento.html#videos' }, { l: 'Video currículum', h: 'talento.html#video-curriculum' }], chips: ['Vacantes', 'Inducción'] },
    { id: 'conocimiento', k: ['conocimiento', 'aprender', 'capsulas', 'capsula', 'mitos', 'realidades', 'datos curiosos', 'investigaciones', 'expertos'], a: 'En Conocimiento hay cápsulas informativas, la dinámica de Mitos y realidades, un quiz de psicología organizacional y el mapa emocional “¿Cómo se siente tu equipo?”. Las entrevistas con expertos, las investigaciones y los datos curiosos están en preparación.', links: [{ l: 'Conocimiento', h: 'conocimiento.html' }], chips: ['Quiz', 'Mapa emocional', 'Mitos y realidades'] },
    { id: 'quiz', k: ['quiz', 'cuestionario', 'trivia', 'preguntas de psicologia'], a: 'El quiz tiene 10 preguntas de opción múltiple sobre psicología organizacional. Después de cada respuesta ves la explicación, y al final recibes tu puntaje y recomendaciones. Tu mejor resultado se guarda en este dispositivo.', links: [{ l: 'Hacer el quiz', h: 'conocimiento.html#quiz' }], chips: ['Mitos y realidades', 'Mapa emocional'] },
    { id: 'mitos', k: ['mitos y realidades', 'mito', 'realidad'], a: 'Mitos y realidades es una dinámica en la que lees una afirmación, decides si es mito o realidad y consultas la explicación. Son 8 afirmaciones sobre clima laboral, bienestar y ética.', links: [{ l: 'Jugar', h: 'conocimiento.html#mitos' }], chips: ['Quiz', 'Cápsulas'] },
    { id: 'mapa', k: ['mapa emocional', 'como se siente tu equipo', 'motivacion', 'estres del equipo', 'comunicacion del equipo', 'confianza', 'colaboracion', 'dimensiones'], a: 'El mapa emocional explora seis dimensiones de un equipo: motivación, estrés, comunicación, confianza, colaboración y bienestar. Cada una tiene una animación, una explicación y recomendaciones generales. Es una herramienta educativa y de sensibilización: no pide datos personales, no guarda tus respuestas y no hace diagnósticos.', links: [{ l: 'Abrir el mapa emocional', h: 'conocimiento.html#mapa' }], chips: ['Quiz', 'Cápsulas'] },
    { id: 'clima', k: ['clima organizacional', 'clima laboral', 'que es el clima'], a: 'El clima organizacional es la percepción que tienen las personas sobre las condiciones, las relaciones interpersonales y el ambiente de su lugar de trabajo. Por eso NEXORA propone diagnosticarlo antes de intervenir.', links: [{ l: 'Cápsulas informativas', h: 'conocimiento.html#capsulas' }], chips: ['Servicios', 'Quiz'] },
    { id: 'nom35', k: ['nom 035', 'nom035', 'riesgo psicosocial', 'riesgos psicosociales', 'norma oficial'], a: 'La NOM-035-STPS-2018 es la norma oficial mexicana sobre factores de riesgo psicosocial en el trabajo: su identificación, análisis y prevención, y la promoción de un entorno organizacional favorable. El Reglamento de conducta de NEXORA indica observar las normas oficiales aplicables al entorno laboral.', links: [{ l: 'Cápsulas informativas', h: 'conocimiento.html#capsulas' }], chips: ['Clima laboral', 'Confidencialidad'] },
    { id: 'confid', k: ['confidencialidad', 'confidencial', 'secreto profesional'], a: 'La confidencialidad es el compromiso de proteger la información privada y no divulgarla sin autorización. NEXORA la considera parte de su identidad: los resultados de evaluación y los datos de cada cliente se resguardan con estricta confidencialidad.', chips: ['Valores', 'Reglamento'] },
    { id: 'contacto', k: ['contacto', 'contactar', 'telefono', 'llamar', 'numero', 'correo', 'email', 'mail', 'escribir', 'comunicarme', 'whatsapp', 'redes', 'instagram', 'facebook', 'siguenos'], a: 'Puedes contactar a NEXORA por:\n• Teléfono: ' + C.phoneDisplay + '\n• Correo: ' + C.email + '\n• Instagram: @' + C.instagramHandle + '\nSu página de Facebook aún no está disponible.', links: [{ l: 'Llamar', h: 'tel:' + C.phoneTel }, { l: 'Enviar correo', h: 'mailto:' + C.email }, { l: 'Instagram', h: C.instagramUrl }], chips: ['Tarjeta digital', 'Vacantes'] },
    { id: 'tarjeta', k: ['tarjeta', 'tarjeta digital', 'compartir contacto', 'guardar contacto', 'vcard'], a: 'En Contacto hay una tarjeta digital: puedes copiar el correo y el teléfono, compartir la tarjeta, descargarla como imagen y guardar el contacto en tu agenda (.vcf).', links: [{ l: 'Tarjeta digital', h: 'contacto.html#tarjeta' }], chips: ['Contacto'] },
    { id: 'ubicacion', k: ['ubicacion', 'direccion', 'donde estan', 'donde queda', 'domicilio', 'como llegar', 'oficinas fisicas', 'mapa'], a: 'NEXORA trabaja en Oaxaca y su modalidad de trabajo es presencial en sus instalaciones. La dirección exacta no está publicada en este sitio; para visitarlos o agendar una cita escribe o llama al equipo.', links: [{ l: 'Contacto', h: 'contacto.html' }], chips: ['Contacto'] },
    { id: 'costos', k: ['precio', 'precios', 'costo', 'costos', 'cuanto cuesta', 'cotizacion', 'cotizar', 'tarifa', 'presupuesto', 'horarios', 'horario de atencion'], a: 'Los precios, cotizaciones y horarios de atención no están publicados en el sitio. Para solicitarlos, contacta directamente al equipo de NEXORA.', links: [{ l: 'Contacto', h: 'contacto.html' }], chips: ['Servicios', 'Contacto'] },
    { id: 'clientes', k: ['clientes', 'certificaciones', 'iso', 'premios', 'reconocimientos', 'casos de exito', 'ya trabajan con'], a: 'NEXORA es un proyecto en etapa de diseño y consolidación. Establecer relaciones con empresas e instituciones, obtener reconocimientos y evaluar certificaciones como ISO 9001, ESR o Great Place to Work son metas de crecimiento descritas en su Manual de bienvenida, no logros ya obtenidos.', links: [{ l: 'Manual de bienvenida (PDF)', h: D.docs.bienvenida.file }], chips: ['Historia', 'Servicios'] },
    { id: 'proyecto', k: ['proyecto escolar', 'practica educativa', 'ugmex', 'universidad', 'quien hizo', 'quienes hicieron', 'autores', 'materia', 'psicologia organizacional ii'], a: 'Este sitio forma parte de una práctica educativa de UGMEX Campus Oaxaca, de la asignatura Psicología Organizacional II. Los documentos de NEXORA indican como autoras y autores a Keilly Soledad Amaya Cruz, Moisés De La Rosa García, Arlette Alondra Leyva Ruíz y Rubén Ramírez Trinidad.', chips: ['¿Qué es NEXORA?', 'Historia'] },
    { id: 'gracias', k: ['gracias', 'muchas gracias', 'perfecto', 'excelente', 'genial', 'adios', 'hasta luego', 'chao', 'bye', 'listo'], a: '¡Con gusto! Si necesitas algo más, aquí estaré. Que tengas un excelente día.', chips: ['¿Qué puedes hacer?', 'Contacto'] }
  ];

  /* Respuestas con tratamiento especial (temas sensibles). Se evalúan antes que la KB. */
  var CRISIS = /suicid|quitarme la vida|quiero morir|me quiero morir|no quiero vivir|hacerme dano|lastimarme|autolesion/;
  var DISTRESS = /ansios|ansiedad|depres|ataque de panico|angustia|no puedo mas|me siento (muy )?(mal|triste|solo|sola)|burnout|agotad|estresad|acoso|hostigamiento|violencia laboral/;
  var SPECIAL = {
    crisis: { text: 'Lamento que estés pasando por algo tan difícil. No estás solo(a) y mereces apoyo ahora. Si estás en peligro o piensas en hacerte daño, llama al 911. En México también puedes comunicarte con la Línea de la Vida: 800 911 2000 (atención las 24 horas), o acudir con una persona de confianza. Yo no soy un servicio de ayuda psicológica y no puedo acompañarte como lo haría un profesional.', chips: ['Contacto'] },
    distress: { text: 'Gracias por contarlo. Lo que describes puede ser importante, y una persona profesional de la salud mental es quien puede orientarte con cuidado; yo solo soy un asistente informativo y no puedo evaluar ni diagnosticar. Si se trata de acoso o violencia en el trabajo, conviene documentarlo y acudir a las instancias internas o a la autoridad laboral. Si lo que quieres es información general, el mapa emocional y las cápsulas explican estos temas de forma educativa.', links: [{ l: 'Cápsulas informativas', h: 'conocimiento.html#capsulas' }, { l: 'Contactar a NEXORA', h: 'contacto.html' }], chips: ['Mapa emocional', 'Contacto'] }
  };

  /* ---------------------------------------------------------------- proveedor local (KB + organigrama) */
  var orgFlat = D.flattenOrg ? D.flattenOrg() : null, orgKeys = [];
  if (orgFlat) orgFlat.nodes.forEach(function (n) {
    if (n.kind === 'dept' || n.kind === 'office' || n.kind === 'area') {
      var key = norm(n.name).replace(/^(oficina|departamento|area)( de| del)?\s+/, '').replace(/^(la |el )/, '');
      if (key.length >= 6) orgKeys.push({ key: key, n: n });
      var full = norm(n.name); if (full !== key) orgKeys.push({ key: full, n: n }); /* p. ej. “area legal” */
    }
  });
  function orgAnswer(q) {
    if (!orgFlat) return null;
    var best = null;
    orgKeys.forEach(function (o) { if (q.indexOf(o.key) > -1 && (!best || o.key.length > best.key.length)) best = o; });
    if (!best) return null;
    var n = best.n, path = [], x = n; while (x) { path.unshift(x); x = x.parent ? orgFlat.byId[x.parent] : null; }
    var area = path.filter(function (p) { return p.kind === 'area'; })[0], text = n.name + ' es ' + (n.kind === 'office' ? 'una oficina' : n.kind === 'dept' ? 'un departamento' : 'un área') + ' de NEXORA';
    if (n.parent) text += ' y depende de ' + orgFlat.byId[n.parent].name;
    text += '.';
    if (n.objective) text += ' Objetivo: ' + n.objective;
    if (n.kind !== 'area' && area) text += ' Funciones de su área (' + area.name + '): ' + area.functions.join(' ');
    if (n.children && n.children.length && n.kind === 'dept') text += ' Tiene a su cargo: ' + n.children.map(function (c) { return orgFlat.byId[c].name; }).join(', ') + '.';
    return { text: text, links: [{ l: 'Verlo en el organigrama', h: 'nosotros.html#organigrama', sel: n.id }], chips: ['Organigrama', 'Contacto'] };
  }
  function score(q, qt, it) {
    var s = 0;
    it.k.forEach(function (k) {
      var nk = norm(k);
      if (nk.indexOf(' ') > -1) { if ((' ' + q + ' ').indexOf(' ' + nk + ' ') > -1) s += 2 + nk.split(' ').length; return; }
      for (var i = 0; i < qt.length; i++) {
        var w = qt[i];
        if (w === nk) { s += 2; break; }
        if (nk.length >= 5 && w.length >= 5 && (w.indexOf(nk.slice(0, -1)) === 0 || nk.indexOf(w.slice(0, -1)) === 0)) { s += 1.5; break; }
        if (nk.length >= 6 && lev(w, nk) <= 1) { s += 1.2; break; }
      }
    });
    return s;
  }
  var local = {
    name: 'local', priority: 0,
    ask: function (query) {
      var q = norm(query), qt = toks(query);
      if (CRISIS.test(q)) return SPECIAL.crisis;
      if (DISTRESS.test(q)) return SPECIAL.distress;
      if (!/vacante|empleo|convocatoria|postular|requisitos|sueldo/.test(q)) { var o = orgAnswer(q); if (o) return o; }
      var best = null, bs = 0;
      NX.nexa.kb.forEach(function (it) { var s = score(q, qt, it); if (s > bs) { bs = s; best = it; } });
      if (best && bs >= 1.5) return { text: best.a, links: best.links, chips: best.chips, id: best.id };
      return null;
    }
  };
  var FALLBACK = { text: 'No encontré una respuesta exacta a esa pregunta. Puedo ayudarte con información sobre NEXORA, sus servicios, vacantes, documentos y contacto. Si necesitas algo más específico, escribe al equipo.', links: [{ l: 'Contacto', h: 'contacto.html' }], chips: ['¿Qué puedes hacer?', '¿Qué es NEXORA?', 'Vacantes', 'Documentos'] };

  /* ---------------------------------------------------------------- API pública */
  var nexa = NX.nexa = {
    kb: KB, providers: [local],
    registerProvider: function (p) { if (!p || typeof p.ask !== 'function') throw new Error('Un proveedor necesita ask(query, ctx)'); p.priority = p.priority || 1; nexa.providers.push(p); nexa.providers.sort(function (a, b) { return b.priority - a.priority; }); },
    answer: function (query) {
      var ctx = { page: doc.body.getAttribute('data-page'), history: hist.slice(-8), kb: KB }, list = nexa.providers.slice(), i = 0;
      return new Promise(function (res, rej) {
        function next() {
          if (i >= list.length) return res(FALLBACK);
          var p = list[i++], r;
          try { r = p.ask(query, ctx); } catch (e) { return rej(e); }
          Promise.resolve(r).then(function (v) { if (v && v.text) res(v); else next(); }, function (e) { if (p === local) rej(e); else { if (g.console) console.warn('[NEXA] proveedor “' + p.name + '” falló; se usa el siguiente.', e); next(); } });
        }
        next();
      });
    }
  };

  /* ---------------------------------------------------------------- interfaz */
  var hist = NX.session.get('nexa:hist', []), root, fab, panel, log, chipsEl, form, input, sendBtn, statusEl, busy = false, opened = false, revealTimer = 0;
  var STATES = { idle: 'En espera', waiting: 'Lista para ayudarte', thinking: 'Pensando…', speaking: 'Respondiendo', error: 'Algo salió mal' };
  function setState(s) { root.setAttribute('data-state', s); statusEl.textContent = STATES[s]; }
  function el(tag, cls, txt) { var e = doc.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; }

  function fillBubble(b, text) {
    b.textContent = '';
    var lines = text.split('\n'), ul = null;
    lines.forEach(function (ln) {
      if (ln.indexOf('• ') === 0) { if (!ul) { ul = el('ul'); b.appendChild(ul); } ul.appendChild(el('li', '', ln.slice(2))); }
      else { ul = null; b.appendChild(el('p', '', ln)); }
    });
  }
  function addLinks(wrap, links) {
    if (!links || !links.length) return;
    var row = el('div', 'nexa-links');
    links.forEach(function (l) {
      var a = el('a', 'nexa-link', l.l); a.href = l.h;
      if (/^https?:/.test(l.h)) { a.target = '_blank'; a.rel = 'noopener'; }
      if (/\.pdf$/i.test(l.h) || /%20/.test(l.h)) { a.target = '_blank'; a.rel = 'noopener'; }
      if (l.sel) a.addEventListener('click', function () { NX.session.set('org:select', l.sel); });
      row.appendChild(a);
    });
    wrap.appendChild(row);
  }
  function setChips(list) {
    chipsEl.textContent = '';
    (list || []).slice(0, 4).forEach(function (t) {
      var b = el('button', 'nexa-chip', t); b.type = 'button';
      b.addEventListener('click', function () { send(t); }); chipsEl.appendChild(b);
    });
    requestAnimationFrame(function () { scrollEnd(); });
  }
  function scrollEnd() { log.scrollTop = log.scrollHeight; }
  function addUser(text, silent) { var m = el('div', 'nexa-msg me'); m.appendChild(el('div', 'nexa-bubble', text)); log.appendChild(m); if (!silent) scrollEnd(); }
  function addBot(r, animate, done) {
    var m = el('div', 'nexa-msg bot'), b = el('div', 'nexa-bubble'); m.appendChild(b); log.appendChild(m);
    if (!animate || NX.reduced()) { fillBubble(b, r.text); addLinks(m, r.links); scrollEnd(); if (done) done(); return; }
    var words = r.text.split(/(\s+)/), i = 0, cur = '';
    b.classList.add('typing');
    (function tick() {
      var n = Math.min(3, Math.max(1, Math.round(words.length / 40)));
      for (var k = 0; k < n * 2 && i < words.length; k++) cur += words[i++];
      fillBubble(b, cur); scrollEnd();
      if (i < words.length) revealTimer = setTimeout(tick, 28); else { b.classList.remove('typing'); addLinks(m, r.links); scrollEnd(); if (done) done(); }
    })();
    b.addEventListener('click', function skip() { b.removeEventListener('click', skip); clearTimeout(revealTimer); i = words.length; fillBubble(b, r.text); b.classList.remove('typing'); if (!m.querySelector('.nexa-links')) addLinks(m, r.links); scrollEnd(); if (done) { var d = done; done = null; d(); } });
  }
  function save(r, uText) { if (uText) hist.push({ r: 'u', t: uText }); if (r) hist.push({ r: 'a', t: r.text, l: r.links, c: r.chips }); hist = hist.slice(-40); NX.session.set('nexa:hist', hist); }

  function send(text) {
    text = String(text || '').trim().slice(0, 300);
    if (!text || busy) return;
    busy = true; sendBtn.disabled = true; input.value = '';
    addUser(text); setChips([]); setState('thinking');
    var started = Date.now();
    nexa.answer(text).then(function (r) {
      var wait = NX.reduced() ? 120 : Math.max(0, Math.min(900, 380 + r.text.length * 1.2) - (Date.now() - started));
      setTimeout(function () {
        setState('speaking'); save(r, text);
        addBot(r, true, function () { setChips(r.chips || FALLBACK.chips); busy = false; sendBtn.disabled = false; setState('waiting'); if (opened) input.focus({ preventScroll: true }); });
      }, wait);
    }, function (e) {
      if (g.console) console.error('[NEXA]', e);
      setState('error');
      var r = { text: 'No pude procesar tu pregunta en este momento. Intenta de nuevo o escribe al equipo de NEXORA.', links: [{ l: 'Contacto', h: 'contacto.html' }], chips: ['Intentar de nuevo'] };
      addBot(r, false); save(r, text);
      setChips([text.length < 60 ? text : '¿Qué puedes hacer?']);
      setTimeout(function () { busy = false; sendBtn.disabled = false; setState('waiting'); }, 1800);
    });
  }

  function open() {
    if (opened) return; opened = true;
    root.classList.add('open'); panel.hidden = false; fab.setAttribute('aria-expanded', 'true'); fab.setAttribute('aria-label', 'Cerrar asistente NEXA');
    root.classList.remove('nudge');
    if (!log.childElementCount) {
      var w = { text: '¡Hola! Soy NEXA, la asistente virtual de NEXORA. Puedo ayudarte a conocer la empresa, encontrar documentos y vacantes, o darte los datos de contacto. ¿En qué te ayudo?', chips: pageChips() };
      addBot(w, false); save(w);
    }
    var last = hist.length ? hist[hist.length - 1] : null;
    setChips(last && last.r === 'a' ? (last.c || pageChips()) : pageChips());
    setState('waiting'); requestAnimationFrame(function () { input.focus({ preventScroll: true }); scrollEnd(); });
  }
  function close() {
    if (!opened) return; opened = false; clearTimeout(revealTimer);
    root.classList.remove('open'); panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); fab.setAttribute('aria-label', 'Abrir asistente NEXA');
    if (!busy) setState('idle'); fab.focus({ preventScroll: true });
  }
  function pageChips() {
    var p = doc.body.getAttribute('data-page');
    return ({ index: ['¿Qué es NEXORA?', 'Servicios', 'Vacantes', 'Contacto'], nosotros: ['Misión', 'Visión', 'Valores', 'Organigrama'], talento: ['Vacantes', 'Entrevista', 'Inducción', 'Documentos'], conocimiento: ['Quiz', 'Mapa emocional', 'Mitos y realidades', 'Cápsulas'], contacto: ['Contacto', 'Tarjeta digital', 'Ubicación', 'Servicios'] })[p] || ['¿Qué es NEXORA?', 'Vacantes', 'Documentos', 'Contacto'];
  }

  function build() {
    root = el('div', 'nexa'); root.setAttribute('data-state', 'idle');
    root.innerHTML =
      '<button type="button" class="nexa-fab" aria-expanded="false" aria-controls="nexa-panel" aria-label="Abrir asistente NEXA">' +
      '<span class="orb" aria-hidden="true"><i class="o-glow"></i><i class="o-ring r1"></i><i class="o-ring r2"></i><i class="o-core"></i><i class="o-wave"></i></span></button>' +
      '<p class="nexa-nudge" role="status"></p>' +
      '<section class="nexa-panel" id="nexa-panel" role="dialog" aria-label="Asistente virtual NEXA" hidden>' +
      '<header class="nexa-head"><span class="orb orb-sm" aria-hidden="true"><i class="o-glow"></i><i class="o-ring r1"></i><i class="o-ring r2"></i><i class="o-core"></i><i class="o-wave"></i></span>' +
      '<div><h2>NEXA</h2><p class="nexa-status" data-status>En espera</p></div>' +
      '<button type="button" class="nexa-x" aria-label="Cerrar asistente"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
      '<div class="nexa-log" role="log" aria-live="polite" aria-label="Conversación con NEXA" tabindex="0"></div>' +
      '<div class="nexa-chips" aria-label="Preguntas sugeridas"></div>' +
      '<form class="nexa-form" autocomplete="off"><label class="sr-only" for="nexa-in">Escribe tu pregunta</label><input id="nexa-in" type="text" maxlength="300" placeholder="Escribe tu pregunta…" enterkeyhint="send">' +
      '<button type="submit" class="nexa-send" aria-label="Enviar"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>' +
      '<p class="nexa-foot">Asistente informativo: no sustituye atención profesional.</p></section>';
    doc.body.appendChild(root);
    fab = root.querySelector('.nexa-fab'); panel = root.querySelector('.nexa-panel'); log = root.querySelector('.nexa-log');
    chipsEl = root.querySelector('.nexa-chips'); form = root.querySelector('.nexa-form'); input = root.querySelector('#nexa-in');
    sendBtn = root.querySelector('.nexa-send'); statusEl = root.querySelector('[data-status]');
    fab.addEventListener('click', function () { opened ? close() : open(); });
    root.querySelector('.nexa-x').addEventListener('click', close);
    form.addEventListener('submit', function (e) { e.preventDefault(); send(input.value); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && opened) close(); });
    /* restaurar conversación de esta visita */
    hist.forEach(function (m) { if (m.r === 'u') addUser(m.t, true); else addBot({ text: m.t, links: m.l }, false); });
    /* invitación discreta, una sola vez por visita */
    if (!NX.session.get('nexa:nudged', false) && !hist.length) {
      setTimeout(function () {
        if (opened) return; var n = root.querySelector('.nexa-nudge'); n.textContent = '¿Necesitas ayuda? Soy NEXA.'; root.classList.add('nudge'); setState('waiting');
        NX.session.set('nexa:nudged', true);
        setTimeout(function () { root.classList.remove('nudge'); if (!opened && !busy) setState('idle'); }, 6500);
      }, 7000);
    }
  }
  (NX.modules = NX.modules || []).push(build);
})(window);
