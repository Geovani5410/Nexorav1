# NEXORA v5 — Plataforma web interactiva

Evolución de **NEXORA v4** (HTML, CSS y JavaScript vanilla) hacia una experiencia más dinámica, interactiva y corporativa. Sigue siendo un **sitio estático**: no necesita backend, claves API ni instalar nada, y está listo para **GitHub Pages**.

> **Bienestar organizacional, grandes resultados.**
> NEXORA es un proyecto de práctica educativa (UGMEX Campus Oaxaca, Psicología Organizacional II) en etapa de diseño y consolidación. El sitio no presenta clientes, certificaciones ni datos que los documentos del proyecto no contengan.

---

## 1. Cómo abrirlo y publicarlo

**Probar en local:** abre `index.html` con doble clic (funciona incluso sin servidor) o, mejor, desde la carpeta del sitio ejecuta `python3 -m http.server 8000` y entra a `http://localhost:8000`.
La descarga de la tarjeta como imagen solo funciona bajo `http(s)`; ver [límites](#7-límites-conocidos-y-pendientes).

**Publicar en GitHub Pages**

1. Copia el **contenido** de esta carpeta (no la carpeta en sí) en tu repositorio, o súbela como repositorio nuevo. El archivo `.nojekyll` ya está incluido.
2. `git add .` → `git commit -m "NEXORA v5"` → `git push`.
3. En GitHub: *Settings → Pages → Deploy from a branch →* rama `main`, carpeta `/ (root)`.

Todas las rutas son **relativas**, así que funcionan tanto en `usuario.github.io/` como en `usuario.github.io/nombre-repo/`.
Los videos (162 MB en total) pesan cada uno menos de 100 MB, que es el límite de GitHub por archivo.

> v4 **no se modificó**: v5 es una carpeta nueva.

---

## 2. Estructura

```
nexora-v5/
├── index.html · nosotros.html · talento.html · conocimiento.html · contacto.html
├── css/
│   ├── styles.css        Tokens, tipografías, layout, cabecera, botones, componentes base
│   ├── animations.css    Secuencia del hero, revelado, orbe de NEXA, transiciones, reducción de movimiento
│   └── interactive.css   Componentes interactivos (tour, organigrama, simulador, quiz, mapa, NEXA…)
├── js/
│   ├── storage.js        localStorage/sessionStorage con respaldo en memoria (nunca lanza errores)
│   ├── data.js           ★ Datos institucionales compartidos (contacto, organigrama, valores, vacantes, documentos)
│   ├── effects.js        Constelación de partículas, contadores, tilt, revelado, confeti, escena “en movimiento”
│   ├── script.js         Menú, pestañas, tarjetas, videos, copiar, avisos, arranque
│   ├── assistant.js      NEXA (asistente virtual) y su base de conocimiento
│   ├── home.js           Valores interactivos del inicio
│   ├── tour.js           Recorrido “Descubre NEXORA”
│   ├── organization.js   Organigrama interactivo
│   ├── talent.js         Vacantes, simulador de entrevista, ruta de inducción
│   ├── knowledge.js      Cápsulas, mitos y realidades, quiz, mapa emocional
│   └── contact.js        Tarjeta digital: compartir, imagen PNG, contacto .vcf
├── fonts/                Sora y Figtree (autoalojadas, licencia SIL OFL incluida)
├── img/  (+ posters/)    Imágenes originales, versiones .webp del logotipo y miniaturas de video
├── video/ · docs/        Videos y PDF originales (sin cambios)
├── qa/check_links.py     Verificador de enlaces, anclas, imágenes y rutas citadas en JS/CSS
└── README.md
```

Los scripts son archivos clásicos (no módulos ES) para que el sitio funcione también abierto desde disco. Cada página carga solo lo que usa.

---

## 3. Novedades por página

### Inicio (`index.html`)
- **Hero** con secuencia de entrada en cinco tiempos: fondo → logotipo → slogan → botones → movimiento ambiental (constelación de partículas conectadas que reacciona al cursor, líneas que se dibujan, nodos que se encienden, formas flotantes). Un clic/toque en el fondo lanza una onda.
- **Qué es NEXORA** con contadores animados calculados desde los datos reales (4 miembros fundadores, 5 áreas, 8 departamentos, 26 oficinas, 11 valores).
- **Áreas principales**: tarjetas con profundidad (se inclinan y cambian de iluminación con el cursor; en pantallas táctiles, el toque las ilumina). Cada una lleva al organigrama con esa área ya abierta.
- **Valores organizacionales**: elige un valor y lee su significado.
- **Servicios**, **NEXORA en movimiento** (logotipo central, ocho conceptos en órbita, partículas y líneas; cada concepto es un botón accesible) y **portales** a Talento y Conocimiento.

### Nosotros (`nosotros.html`)
- **Descubre NEXORA**: recorrido de 7 pasos (Historia, Quiénes somos, Objetivo, Misión y visión, Filosofía, Valores, Cultura) con barra de progreso, temas ya explorados (se recuerdan) y navegación por teclado (flechas, Inicio, Fin). Los enlaces antiguos de v4 (`#historia`, `#valores`…) abren el paso correspondiente. Se conservan las tarjetas que voltean y los valores desplegables.
- **Slogan y logotipo**: significado, colorimetría y copiado del código de cada color.
- **Organigrama interactivo** con los datos reales: selecciona el CEO, el asistente ejecutivo, cada área, departamento u oficina y verás su objetivo, sus funciones, de quién depende y qué tiene a su cargo; el camino jerárquico se ilumina. En celular se convierte en una lista anidada. La imagen original sigue disponible como alternativa.

### Talento (`talento.html`)
- **Portal de vacantes**: las dos convocatorias que existen (Asistente ejecutivo y Oficina de Psicología Organizacional), con funciones, perfil, modalidad, prestaciones, video, documento y botones para escribir o copiar correo/teléfono. No se inventó ninguna vacante.
- **Simulador de entrevista**: 10 preguntas adaptadas de los *Instrumentos de entrevistas* de NEXORA, barra de progreso, revisión final con observaciones orientativas (extensión y presencia de ejemplo/cierre), recomendaciones generales, copiar o descargar las respuestas en `.txt`. **Es educativo; no es diagnóstico ni evaluación certificada. Las respuestas no se envían ni se guardan.**
- **Ruta de inducción**: 7 etapas con recursos reales (videos, manuales, las 6 fases del manual de inducción), marcado de etapas, progreso guardado en `localStorage`, pantalla de felicitación con animación y confeti, y reinicio.
- Se conservan todos los videos y documentos (bienvenida, despedida, inducción, currículum, batería, entrevistas, manuales) con carga diferida y miniatura.

### Conocimiento (`conocimiento.html`)
- **Cápsulas informativas** (8) expandibles, con tema, información, elemento visual y fuente.
- **Mitos y realidades** (8 afirmaciones en orden aleatorio, retroalimentación y explicación).
- **Quiz** de 10 preguntas con validación, explicación, puntaje, barra de progreso, recomendaciones y **mejor resultado guardado**.
- **Mapa emocional “¿Cómo se siente tu equipo?”**: seis dimensiones (motivación, estrés, comunicación, confianza, colaboración, bienestar), cada una con su propia animación en canvas, explicación, control de intensidad y recomendaciones generales. No pide datos personales, no guarda nada y no diagnostica.
- *Entrevista con expertos*, *Investigaciones* y *Datos curiosos* siguen marcados como **Próximamente** (no hay contenido real que mostrar; ver pendientes).

### Contacto (`contacto.html`)
Tarjeta digital con luz que sigue al cursor, botones de llamar/correo/Instagram, **copiar correo y teléfono**, **compartir** (hoja nativa del sistema o copia al portapapeles), **descargar como imagen PNG** y **guardar contacto (.vcf)**.

### En todas las páginas
**NEXA**, botón flotante con orbe animado, barra de progreso de lectura, menú móvil, enlace «Saltar al contenido» y un fundido de entrada al cambiar de página.

---

## 4. NEXA, la asistente virtual

Funciona **sin claves API y sin backend**. Responde con una base de conocimiento local construida a partir de los documentos del proyecto: qué es NEXORA, servicios, misión, visión, filosofía, cultura, valores, historia, logotipo, organigrama (incluida cualquier área, departamento u oficina por nombre), vacantes, entrevista, pruebas, inducción, documentos, reglamento, políticas, videos, contenidos de Conocimiento, contacto, ubicación y costos (indica que no están publicados).

**Estados visuales** (cada uno con su animación): *inactivo* (respira), *esperando* (pulsos hacia afuera), *procesando* (anillos rápidos), *respondiendo* (núcleo vibrante y ondas verdes) y *error* (color coral y sacudida).

**Temas sensibles:** si alguien expresa malestar emocional o riesgo, NEXA no intenta “tratarlo”: responde con cuidado, aclara que es un asistente informativo y orienta a ayuda profesional. Para riesgo de hacerse daño menciona el 911 y la Línea de la Vida (800 911 2000). *Verifica este número antes de publicar; los números de ayuda pueden cambiar.*

### Ampliar sus respuestas
Agrega un objeto al arreglo `KB` de `js/assistant.js`:

```js
{ id: 'horario', k: ['horario', 'cuando atienden', 'dias de atencion'],
  a: 'Atendemos de lunes a viernes de 9:00 a 17:00.\n• Línea 2 de lista',
  links: [{ l: 'Contacto', h: 'contacto.html' }],
  chips: ['Contacto', 'Servicios'] }
```
`k` son palabras o frases clave (sin importar acentos ni mayúsculas; tolera una letra de error), `a` la respuesta (`\n` separa párrafos y `• ` crea listas), `links` botones de enlace y `chips` preguntas sugeridas.

### Conectar una IA después (sin reconstruir nada)
NEXA usa **proveedores** ordenados por prioridad. El local siempre queda al final como respaldo. Para añadir un modelo de lenguaje, registra un proveedor que llame a **tu propio servidor intermedio** (nunca pongas una clave API en el navegador):

```js
NX.nexa.registerProvider({
  name: 'mi-ia', priority: 10,
  ask: async function (query, ctx) {            // ctx = { page, history, kb }
    const r = await fetch('https://tu-servidor.example/nexa', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, history: ctx.history })
    });
    if (!r.ok) return null;                      // null → pasa al siguiente proveedor y, al final, a la KB local
    const d = await r.json();
    return { text: d.text, links: d.links, chips: d.chips };
  }
});
```
Si el proveedor falla o devuelve `null`, NEXA sigue funcionando con la KB local.

---

## 5. Dónde editar cada cosa

| Qué | Dónde |
|---|---|
| Teléfono, correo, Instagram, Facebook | `js/data.js` → `contact` (y los HTML, donde aparecen escritos) |
| Organigrama, objetivos y funciones | `js/data.js` → `org` |
| Valores, servicios, documentos, vacantes | `js/data.js` |
| Preguntas del simulador y etapas de la ruta | `js/talent.js` |
| Cápsulas, mitos, quiz, mapa emocional | `js/knowledge.js` |
| Respuestas de NEXA | `js/assistant.js` → `KB` |
| Colores, tipografías, espacios | `css/styles.css` → variables en `:root` |

Para activar Facebook cuando exista: pon la URL en `contact.facebookUrl` y reemplaza el bloque “Próximamente” de `contacto.html`.

---

## 6. Accesibilidad, movimiento y rendimiento

- **`prefers-reduced-motion`**: se apagan las animaciones de entrada, las líneas dibujadas, el movimiento de partículas (queda una imagen fija), la inclinación de tarjetas, el confeti, la escritura de NEXA y el fundido de entrada. Todo el contenido sigue visible.
- **Teclado y lectores de pantalla:** enlace para saltar al contenido, foco visible, pestañas con flechas, `aria-live` en respuestas y resultados, `aria-pressed/expanded/current` en controles, barras de progreso con `role="progressbar"`, objetivos táctiles de 44 px o más.
- **Sin JavaScript** el contenido, las cifras y las vacantes siguen visibles (las partes interactivas muestran un aviso).
- **Rendimiento:** sin bibliotecas ni servicios externos (tipografías autoalojadas). Los canvas se pausan fuera de pantalla y con la pestaña en segundo plano, la densidad de partículas baja en móviles y solo se animan `transform`/`opacity`. Logotipo en WebP (≈7 veces más ligero, con respaldo PNG). Videos con `preload="none"` y miniatura: no se descargan hasta reproducirlos. Carga inicial medida: ≈100–380 KB con gzip según la página (la más pesada es Talento, por las miniaturas).
- **Texto justificado** en los párrafos largos (requisito del proyecto en v4, con separación silábica automática). Los componentes de interfaz van alineados a la izquierda.

---

## 7. Límites conocidos y pendientes

**Limitaciones técnicas (sitio estático)**
- No hay backend: el simulador, el quiz y el mapa no envían nada a ningún servidor. El avance de la ruta de inducción, el mejor resultado del quiz y los temas explorados del recorrido se guardan **solo en el navegador de cada persona** (no se comparten entre dispositivos). Si el navegador bloquea el almacenamiento, funciona durante la visita sin guardar.
- NEXA **no es una IA**: responde solo lo que está en su base. Lo que no sabe lo dice y remite a contacto.
- «Descargar imagen» necesita abrir el sitio por `http(s)` (como en GitHub Pages); abierto desde disco el navegador bloquea el canvas y el sitio lo avisa. «Guardar contacto (.vcf)» funciona siempre.
- Se probó la API *View Transitions* para animar la salida entre páginas, pero en Chromium 158 provocaba un error no capturado en la consola, así que se reemplazó por un fundido de entrada simple. Las páginas no tienen animación de salida.

**Contenido que necesita al equipo**
- *Entrevista con expertos*, *Investigaciones* y *Datos curiosos*: sin contenido real todavía. No se inventó ninguno.
- El contenido de cápsulas, mitos, quiz y mapa emocional es **educativo y general**, sin estadísticas ni fuentes inventadas; las definiciones vienen de los glosarios de los manuales de NEXORA. Conviene que lo revise la docente o el equipo antes de publicarlo.
- Los videos siguen **sin subtítulos ni transcripción** (criterio WCAG 1.2.2).
- Las imágenes de “Imagen pendiente” de v4 (Quiénes somos y Cultura) se sustituyeron por elementos gráficos propios; si hay fotos reales, se pueden agregar.
- La dirección y los horarios de NEXORA no están en los documentos: el sitio no los muestra.
- El organigrama funcional (Manual de bienvenida, p. 19) corta el objetivo de Capital Humano en «…relaciones laborales de»; se transcribió sin completar la frase.
- En el organigrama original aparece **«Oficina de pesos y fiscalidad»** (probable errata de la imagen) y en v4 se corrigió «consultoría y diagnóstico inicial»; se conservaron los nombres de v4. Conviene confirmarlos.

---

## 8. Decisiones sobre el contenido original

- **Videos de bienvenida/despedida:** en v4 sus archivos están intercambiados a propósito (commit «Intercambio en los videos»): la sección *Bienvenida* carga `video_despedida.mp4` y viceversa. Se **conserva ese mapeo** para no alterar lo que ya se ve; si renombras los archivos, intercambia las rutas en `talento.html`.
- **Instagram:** se muestra `@nexora_consultoria` (sin acento), como en la URL y en los PDF; en v4 el texto decía «nexora_consultoría».
- **Textos institucionales:** misión, visión, filosofía, cultura, valores, historia y objetivo se leen directamente de v4 y se verificó por código que no cambiaron.
- **Se conserva todo lo anterior:** páginas, ids de sección (`#convocatoria`, `#video-bienvenida`, `#manuales`…), videos, PDF, imágenes, logotipo y datos de contacto. Se retiró la barra lateral de v4 (ahora hay una cabecera superior) y la fuente de Google Fonts (ahora local).

---

## 9. Cómo se verificó (v5)

Se ejecutaron en Chromium (con capturas de pantalla revisadas a mano) estas comprobaciones:
- 5 páginas × escritorio (1366 px) y celular (390 px): **0 errores de consola, 0 solicitudes fallidas**; apertura por `http://` y por `file://`.
- **Desbordes horizontales:** ninguno en 30 combinaciones (320, 360, 768, 1024, 1280 y 1920 px × 5 páginas) con componentes expandidos.
- **axe-core** (WCAG 2.0/2.1/2.2 A y AA + buenas prácticas): 0 violaciones en las 5 páginas, en escritorio y en celular.
- **Flujos completos automatizados:** simulador de entrevista, ruta de inducción (con persistencia tras recargar), vacantes, cápsulas, mitos, quiz (con mejor resultado guardado), mapa emocional (6 dimensiones), valores, escena en movimiento (8 de 8), organigrama (selección de área, departamento y oficina) y 28 preguntas a NEXA, incluidas faltas de ortografía y mensajes sensibles.
- **Robustez:** movimiento reducido, JavaScript desactivado y navegación con teclado.
- `python3 qa/check_links.py` → 0 errores (enlaces, anclas, imágenes y rutas citadas en JS/CSS).

**No se pudo probar:** Safari, Firefox, iPhone/Android reales, lector de pantalla ni pruebas con usuarios. Ver `docs/CALIDAD.md`.

---

## 10. Créditos y licencias

Tipografías **Sora** y **Figtree** (SIL Open Font License 1.1; licencias en `fonts/`). Todo el contenido institucional pertenece al proyecto NEXORA.
# Nexorav1
