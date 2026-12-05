/* NEXORA v5 · data.js
   Fuente única de datos institucionales compartidos (asistente NEXA, inicio, organigrama, talento).
   Todo el contenido proviene de los textos y documentos del proyecto v4 (páginas HTML y PDF).
   Para ampliar o corregir información, edita este archivo: no hay que tocar la lógica. */
(function (g) {
  'use strict';
  var NX = g.NX = g.NX || {};

  NX.data = {

    /* ---------- Contacto (datos existentes; no se agregan enlaces nuevos) ---------- */
    contact: {
      name: 'NEXORA',
      slogan: 'Bienestar organizacional, grandes resultados',
      tagline: 'Conectamos personas, impulsamos el cambio',
      phoneDisplay: '951 609 31 26',
      phoneTel: '+529516093126',
      email: 'somosnexora@gmail.com',
      instagramHandle: 'nexora_consultoria',
      instagramUrl: 'https://www.instagram.com/nexora_consultoria',
      facebookUrl: null /* pendiente: v4 indica “Próximamente”, no se inventa enlace */
    },

    /* ---------- Organigrama (estructura de la imagen + objetivos y funciones del
         “Organigrama funcional” del Manual de Bienvenida, p. 19) ---------- */
    org: {
      ceo: {
        id: 'ceo', level: 'Dirección', name: 'CEO · Dirección general',
        officialName: 'Director(a) general (CEO)',
        objective: 'Dirigir, planificar y supervisar la estrategia global de la organización para asegurar el bienestar organizacional y el crecimiento sostenible.',
        functions: [
          'Cumplir acuerdos y representar legalmente.',
          'Planear, organizar y dirigir actividades operativas y administrativas.',
          'Formular el presupuesto de la empresa.',
          'Garantizar el cumplimiento de la visión de NEXORA.'
        ]
      },
      assistant: {
        id: 'asistente', level: 'Apoyo a la dirección', name: 'Asistente ejecutivo(a)',
        parent: 'ceo',
        objective: null,
        functions: [
          'Administrar la agenda y citas de la Dirección.',
          'Redactar y archivar correspondencia y reportes.',
          'Coordinar logística de reuniones y eventos.',
          'Servir de enlace con gerentes y clientes externos.'
        ]
      },
      areas: [
        {
          id: 'tecnica', name: 'Área técnica y operativa',
          gerencia: 'Gerencia técnica y operativa (área técnica)',
          objective: 'Coordinar y supervisar los servicios de salud y psicología para garantizar la calidad operativa.',
          functions: [
            'Planificar y evaluar los programas de salud y psicología organizacional.',
            'Formular planes de mejora en ergonomía y salud ocupacional.',
            'Dirigir las labores técnicas del personal a su cargo.',
            'Supervisar la capacitación y formación continua.'
          ],
          departments: [
            { id: 'salud', name: 'Departamento de salud', offices: [
              'Oficina de psicología organizacional', 'Oficina de psicología clínica',
              'Oficina de ergonomía', 'Oficina de salud ocupacional'] },
            { id: 'psicologia', name: 'Departamento de psicología', offices: [
              'Oficina de capacitación y formación continua empresarial',
              'Oficina de talleristas', 'Oficina de arquitectura'] }
          ]
        },
        {
          id: 'comercial', name: 'Área comercial y de consultoría externa',
          gerencia: 'Gerencia comercial y consultoría',
          objective: 'Desarrollar estrategias comerciales y de vinculación externa para el crecimiento del negocio.',
          functions: [
            'Diseñar el plan de ventas y vinculación empresarial.',
            'Supervisar la consultoría y diagnóstico inicial de clientes.',
            'Coordinar las campañas de marketing, redes sociales y relaciones públicas.',
            'Evaluar el servicio y soporte técnico ofrecido a clientes.'
          ],
          departments: [
            { id: 'vinculacion', name: 'Departamento de vinculación empresarial', offices: [
              'Oficina de consultoría y diagnóstico inicial',
              'Oficina de seguimiento empresarial', 'Oficina de relaciones públicas'] },
            { id: 'inteligencia', name: 'Departamento de Inteligencia y Soporte Técnico', offices: [
              'Oficina de redes sociales',
              'Oficina de soporte técnico, tecnologías de la información y ciberseguridad',
              'Oficina de atención al cliente'] }
          ]
        },
        {
          id: 'legal', name: 'Área legal',
          gerencia: 'Gerencia legal (área legal)',
          objective: 'Garantizar la legalidad de las operaciones de la empresa, gestionar contratos y resolver conflictos jurídicos.',
          functions: [
            'Asesorar en el cumplimiento de las normativas vigentes.',
            'Redactar, revisar y gestionar contratos y convenios.',
            'Resolver disputas y representar legalmente a la empresa.',
            'Supervisar y coordinar el departamento de compliance.'
          ],
          departments: [
            { id: 'compliance', name: 'Departamento compliance', offices: ['Oficina de abogados laborales'] }
          ]
        },
        {
          id: 'capital', name: 'Área de capital humano',
          gerencia: 'Gerencia de capital humano',
          /* El organigrama funcional original corta la frase en “…relaciones laborales de”; se transcribe sin completarla. */
          objective: 'Gestionar el talento, la cultura y las relaciones laborales.',
          functions: [
            'Dirigir los procesos de reclutamiento y selección de personal.',
            'Administrar la nómina y prestaciones del personal.',
            'Implementar planes de capacitación y evaluación del desempeño.',
            'Promover un clima y cultura organizacional favorable.'
          ],
          departments: [
            { id: 'talento', name: 'Departamento de talento humano', offices: [
              'Oficina de reclutamiento y selección', 'Oficina de administración de personal',
              'Oficina de capacitación y desarrollo humano', 'Oficina de evaluación del desempeño',
              'Oficina de clima y cultura organizacional', 'Oficina de relaciones laborales y seguridad'] }
          ]
        },
        {
          id: 'admin', name: 'Área administrativa y contable',
          gerencia: 'Gerencia administrativa y contable',
          objective: 'Administrar los recursos financieros, materiales y documentales de la empresa.',
          functions: [
            'Controlar el presupuesto, facturación y obligaciones fiscales.',
            'Supervisar la gestión documental, archivo y servicios generales.',
            'Coordinar las compras y el mantenimiento de las instalaciones.',
            'Presentar informes financieros para la toma de decisiones.'
          ],
          departments: [
            { id: 'servadmin', name: 'Departamento de servicios administrativos', offices: [
              'Oficina de gestión documental y archivo', 'Oficina de servicios generales y mantenimiento'] },
            { id: 'contable', name: 'Departamento contable', offices: [
              'Oficina de contabilidad general', 'Oficina de pesos y fiscalidad',
              'Oficina de presupuestos y compras', 'Oficina de facturas electrónicas'] }
          ]
        }
      ]
    },

    /* ---------- Valores (nosotros.html) ---------- */
    values: [
      { group: 'Socios o socias', intro: 'Los valores que guían el actuar de quienes forman parte de NEXORA y fortalecen su propósito.', items: [
        { name: 'Ética', text: 'Actuamos con integridad, honestidad y coherencia en todas nuestras acciones.' },
        { name: 'Compromiso', text: 'Cumplimos con responsabilidad los objetivos y retos de la organización.' },
        { name: 'Liderazgo', text: 'Inspiramos, orientamos y fomentamos el desarrollo de las personas y los equipos.' },
        { name: 'Adaptabilidad', text: 'Afrontamos los cambios con una actitud positiva y buscamos soluciones innovadoras.' }] },
      { group: 'Servicio', intro: 'La forma en que brindamos soluciones y generamos valor en cada intervención.', items: [
        { name: 'Precisión', text: 'Ofrecemos diagnósticos y soluciones basadas en información confiable y metodologías rigurosas.' },
        { name: 'Pragmatismo', text: 'Diseñamos estrategias realistas y efectivas, enfocadas en resultados.' },
        { name: 'Empatía', text: 'Escuchamos y comprendemos las necesidades de cada persona y organización.' }] },
      { group: 'Organización', intro: 'Los valores que fortalecen la estructura, la convivencia y el crecimiento de NEXORA como equipo.', items: [
        { name: 'Colaboración', text: 'Trabajamos en equipo, compartimos ideas y potenciamos nuestras capacidades.' },
        { name: 'Responsabilidad', text: 'Asumimos nuestros compromisos y cumplimos con nuestras tareas y objetivos.' },
        { name: 'Respeto', text: 'Valoramos la diversidad, las opiniones y la dignidad de todas las personas.' },
        { name: 'Innovación', text: 'Buscamos nuevas formas de hacer las cosas para mejorar continuamente.' }] }
    ],

    /* ---------- Textos institucionales (idénticos a nosotros.html de v4) ---------- */
    texts: {
      mision: 'Brindar servicios de consultoría especializada en desarrollo organizacional y psicología del trabajo a instituciones públicas y privadas en Oaxaca, mediante el diagnóstico y la intervención en el entorno laboral, contribuyendo a la mejora del clima organizacional, el bienestar de las y los colaboradores y la calidad del servicio.',
      vision: 'Ser una consultoría referente en Oaxaca en el ámbito del desarrollo organizacional y la psicología del trabajo, reconocida por la calidad de sus servicios y su compromiso con la construcción de entornos laborales saludables, el fortalecimiento de las organizaciones y la mejora continua de sus servicios.',
      objetivo: 'Establecer una consultoría especializada en desarrollo organizacional y psicología del trabajo en Oaxaca, enfocada en diagnosticar e intervenir tanto en instituciones públicas y privadas para la mejora del clima laboral como la calidad del servicio.',
      filosofia: 'Evaluar, diagnosticar e intervenir psicoeducativamente en instituciones públicas y privadas de la sociedad oaxaqueña, mediante la aplicación rigurosa de instrumentos de evaluación psicolaboral y capacitaciones hechas a la medida, facilitando el fortalecimiento de la salud mental laboral, la prevención de riesgos psicosociales y la optimización del clima organizacional, al tiempo que brindamos un servicio accesible y de alta calidad que impulse la excelencia en la atención a sus usuarios.',
      cultura: 'Se propone fomentar una cultura empresarial colaborativa con enfoque humanista, orientada al bienestar del personal, la comunicación efectiva, el trabajo en equipo y el desarrollo de competencias laborales. Esta cultura busca promover un ambiente organizacional basado en el respeto, la confianza, la participación y el compromiso de los trabajadores.',
      quienes: 'NEXORA es una propuesta de organización dedicada a la orientación y el desarrollo organizacional, cuyo propósito es contribuir al bienestar psicológico de las personas y al fortalecimiento de las organizaciones.',
      estado: 'NEXORA es un proyecto de práctica educativa (UGMEX Campus Oaxaca, Psicología Organizacional II) que se encuentra en etapa de diseño y consolidación de su propuesta institucional.'
    },

    /* ---------- Servicios (de “Quiénes somos”, “Cultura” y “Filosofía”) ---------- */
    services: [
      { id: 'evaluacion', name: 'Evaluación psicológica laboral', text: 'Instrumentos de evaluación psicolaboral aplicados con rigor para conocer las necesidades de personas y puestos.', icon: 'check' },
      { id: 'diagnostico', name: 'Diagnóstico del clima organizacional', text: 'Identificamos necesidades y áreas de oportunidad de las instituciones públicas y privadas.', icon: 'pulse' },
      { id: 'intervencion', name: 'Intervenciones psicoeducativas', text: 'Acciones diseñadas a partir de los resultados del diagnóstico para mejorar relaciones y desempeño.', icon: 'nodes' },
      { id: 'capacitacion', name: 'Capacitaciones a la medida', text: 'Formación adaptada a cada organización para prevenir riesgos psicosociales y fortalecer la salud mental laboral.', icon: 'spark' }
    ],

    /* ---------- Documentos (PDF existentes) ---------- */
    docs: {
      bienvenida: { id: 'manual-bienvenida', title: 'Manual de bienvenida', file: 'docs/MANUAL%20DE%20BIENVENIDA%20NEXORA.pdf', thumb: 'img/miniaturas/manual-bienvenida.jpg',
        text: 'Identidad corporativa y proceso de incorporación: misión, visión, valores, estructura, reglamento de conducta y vestimenta.' },
      induccion: { id: 'manual-induccion', title: 'Manual de inducción al puesto de trabajo', file: 'docs/manual-induccion-puesto-trabajo.pdf', thumb: 'img/miniaturas/manual-induccion.jpg',
        text: 'Guía de incorporación al puesto con seis fases: socialización, entrenamiento, orientación, alineación, fidelización y evaluación.' },
      politicas: { id: 'manual-politicas', title: 'Manual de políticas empresariales', file: 'docs/MANUAL%20DE%20POLITICAS%20EMPRESARIALES.pdf', thumb: 'img/miniaturas/manual-politicas.jpg',
        text: 'Políticas organizacionales, tecnológicas, de protección de datos, de seguridad y salud en el trabajo, medioambiental, financiera, administrativa, jurídica y de recursos humanos.' },
      reglamento: { id: 'reglamento-interno', title: 'Reglamento interno de trabajo', file: 'docs/Reglamento%20Interno%20de%20Trabajo%20NEXORA.pdf', thumb: 'img/miniaturas/reglamento-interno.jpg',
        text: 'Derechos y obligaciones, prohibiciones, ingreso, jornada, ausencias, vacaciones, capacitación, atención de reclamos, sanciones y periodo de prueba.' },
      entrevistas: { id: 'instrumentos-entrevistas', title: 'Instrumentos de entrevistas', file: 'docs/instrumentos-entrevistas.pdf', thumb: 'img/miniaturas/instrumentos-entrevistas.jpg',
        text: 'Guías de entrevista general y específica por fases para los procesos de selección.' },
      bateria: { id: 'bateria-psicometrica', title: 'Batería de pruebas psicométricas', file: 'docs/bateria-psicometrica-puestos.pdf', thumb: 'img/miniaturas/bateria-psicometrica.jpg',
        text: 'Propuesta de pruebas psicológicas por puesto: personalidad, aptitudes, habilidades, desempeño y conocimientos.' },
      flyer: { id: 'flyer-asistente', title: 'Convocatoria: asistente ejecutivo', file: 'docs/asistente%20ejecutivo%20flyer%20nexora.pdf', thumb: 'img/miniaturas/flyer-asistente.jpg',
        text: 'Flyer de la vacante de asistente ejecutivo(a).' }
    },

    /* ---------- Vacantes publicadas (solo las que existen en el proyecto) ---------- */
    vacancies: [
      {
        id: 'asistente-ejecutivo',
        title: 'Asistente ejecutivo(a)',
        area: 'Dirección general',
        about: 'Consultoría en psicología organizacional y desarrollo humano. Buscamos mejorar continuamente la cultura y el clima laboral de instituciones públicas y privadas, promoviendo el desempeño organizacional y el bienestar humano.',
        functions: [
          'Organizar agendas, reuniones y citas.',
          'Elaborar documentos e informes administrativos.',
          'Coordinar la comunicación interna y externa.',
          'Apoyar en la organización y seguimiento de proyectos.'
        ],
        profile: [
          'Licenciatura en Administración, Psicología o áreas afines.',
          'Manejo de paquetería Office.',
          'Organización, responsabilidad y comunicación efectiva.',
          'Trabajo en equipo, discreción y proactividad.',
          'Experiencia deseable de 6 meses a 1 año.'
        ],
        mode: 'Presencial, en las instalaciones de NEXORA en Oaxaca.',
        benefits: ['Sueldo competitivo.', 'Prestaciones de ley.', 'Capacitación y desarrollo profesional.', 'Oportunidades de crecimiento laboral.'],
        apply: 'Envía tu CV a somosnexora@gmail.com o al 951 609 31 26.',
        docKey: 'flyer',
        video: null
      },
      {
        id: 'psicologia-organizacional',
        title: 'Oficina de Psicología Organizacional',
        area: 'Área técnica y operativa · Departamento de salud',
        about: 'Vacante presentada en video por NEXORA. Los requisitos, funciones y condiciones se explican en la convocatoria en video.',
        functions: null,
        profile: null,
        mode: null,
        benefits: null,
        apply: 'Para postularte o resolver dudas escribe a somosnexora@gmail.com o llama al 951 609 31 26.',
        docKey: 'bateria',
        docLabel: 'Batería de pruebas por puesto',
        video: { src: 'video/vacante-psicologia-organizacional.mp4', poster: 'img/posters/vacante-psicologia-organizacional.jpg', title: 'Vacante: Oficina de Psicología Organizacional' }
      }
    ],

    /* Puestos para los que NEXORA diseñó instrumentos de selección (Batería psicométrica, PDF).
       No son vacantes abiertas: se muestran como información. */
    selectionProfiles: ['Asistente ejecutivo', 'Psicología organizacional', 'Talleristas', 'Relaciones públicas', 'Abogados laborales', 'Capacitación y desarrollo humano']
  };

  /* ---------- Utilidades de datos ---------- */
  /* Aplana el organigrama en una lista de nodos con relaciones. Lo usan organization.js y NEXA. */
  NX.data.flattenOrg = function () {
    var o = NX.data.org, nodes = [], byId = {};
    function add(n) { nodes.push(n); byId[n.id] = n; return n; }
    add({ id: 'ceo', kind: 'ceo', name: o.ceo.name, label: 'CEO', level: o.ceo.level, parent: null, objective: o.ceo.objective, functions: o.ceo.functions, children: [] });
    add({ id: 'asistente', kind: 'assistant', name: o.assistant.name, label: o.assistant.name, level: o.assistant.level, parent: 'ceo', objective: null, functions: o.assistant.functions, children: [] });
    byId.ceo.children.push('asistente');
    o.areas.forEach(function (a) {
      add({ id: a.id, kind: 'area', name: a.name, label: a.name, level: 'Área', gerencia: a.gerencia, parent: 'ceo', objective: a.objective, functions: a.functions, children: [] });
      byId.ceo.children.push(a.id);
      a.departments.forEach(function (d) {
        add({ id: d.id, kind: 'dept', name: d.name, label: d.name, level: 'Departamento', parent: a.id, children: [] });
        byId[a.id].children.push(d.id);
        d.offices.forEach(function (of, i) {
          var oid = d.id + '-o' + (i + 1);
          add({ id: oid, kind: 'office', name: of, label: of, level: 'Oficina', parent: d.id, children: [] });
          byId[d.id].children.push(oid);
        });
      });
    });
    return { nodes: nodes, byId: byId };
  };

  NX.data.orgStats = function () {
    var o = NX.data.org, dep = 0, off = 0;
    o.areas.forEach(function (a) { dep += a.departments.length; a.departments.forEach(function (d) { off += d.offices.length; }); });
    var vals = 0; NX.data.values.forEach(function (v) { vals += v.items.length; });
    return { areas: o.areas.length, departments: dep, offices: off, values: vals, founders: 4 };
  };
})(window);
