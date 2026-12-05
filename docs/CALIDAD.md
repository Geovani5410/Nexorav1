# Calidad de la interfaz — NEXORA v5

> **Aviso:** este documento describe cómo la página aplica criterios de normas ISO y qué comprobaciones se hicieron. **No es una certificación.** ISO 9001 certifica el sistema de gestión de una organización, no una página web; aquí se usa como referencia de mejora continua y de atención a la satisfacción del cliente.

## Normas de referencia y cómo se aplican

| Norma | Qué busca | Cómo se aplica en el sitio |
|---|---|---|
| **ISO 9241-11** (usabilidad) | Que las personas logren su objetivo con eficacia, eficiencia y satisfacción | Cinco páginas con el mismo menú y pestañas por sección; las herramientas interactivas (simulador, ruta, quiz, mapa) guían paso a paso y muestran el avance. Sección «Tu opinión» para conocer la satisfacción. |
| **ISO 9241-110** (principios de interacción) | Interfaz clara, coherente y tolerante a errores de uso | Página actual marcada en el menú; mismo diseño en todas las páginas; zonas táctiles de 44 px o más; el menú y NEXA se cierran con Esc; las dinámicas permiten volver atrás, saltar o reiniciar; los errores de NEXA se explican y ofrecen reintento. |
| **ISO 9241-210** (diseño centrado en las personas) | Diseñar con ciclos de prueba y mejora | En v5 cada componente se revisó con capturas en escritorio y celular, y se corrigieron los problemas encontrados (ver abajo). Falta la prueba con personas usuarias. |
| **ISO/IEC 25010** (calidad del software) | Eficiencia, compatibilidad, fiabilidad, usabilidad, accesibilidad | Animaciones solo de `transform`/`opacity`, pausadas fuera de pantalla; sin bibliotecas ni servicios externos; funciona con JavaScript desactivado (contenido) y abierto desde disco; sin errores de consola. |
| **ISO/IEC 40500** (WCAG, accesibilidad web) | Contenido perceptible, operable, comprensible y robusto | Enlace «Saltar al contenido»; navegación con teclado y foco visible; pestañas con flechas; idioma `es`; textos alternativos; `aria-live` en resultados; respeta «reducir movimiento». |
| **ISO 9001** (gestión de la calidad) | Atender y medir la satisfacción del cliente; mejora continua | Canal de comentarios en Contacto; revisiones con la lista de abajo. |

## Comprobaciones realizadas en v5 (Chromium 158, con capturas revisadas a mano)

- **Accesibilidad (axe-core, WCAG 2.0/2.1/2.2 A y AA + buenas prácticas, incluye contraste de color):** 0 violaciones en las 5 páginas, en escritorio (1366 px) y celular (390 px). La primera pasada encontró 2 problemas (contraste de un texto pequeño sobre verde y nombre accesible de los botones de color); se corrigieron.
- **Consola y red:** 0 errores y 0 solicitudes fallidas en las 5 páginas (escritorio y celular, por `http://` y por `file://`), incluida la navegación entre páginas.
- **Desbordes:** sin scroll horizontal en 30 combinaciones (320, 360, 768, 1024, 1280 y 1920 px × 5 páginas), con organigrama, vacantes, etapas de inducción y NEXA abiertos.
- **Enlaces e imágenes:** `python3 qa/check_links.py` → 0 errores (enlaces, anclas, imágenes, y rutas citadas en `js/` y `css/`).
- **Flujos automatizados de punta a punta:** simulador, ruta de inducción (con persistencia), vacantes, cápsulas, mitos y realidades, quiz (mejor resultado guardado), mapa emocional, valores, escena en movimiento, organigrama, recorrido (flechas, enlaces antiguos de v4 y persistencia), tarjeta digital (copiar, compartir, PNG de 1050×600 y .vcf válido) y 28 preguntas a NEXA.
- **Robustez:** `prefers-reduced-motion` (0 animaciones CSS activas, todo el contenido visible), JavaScript desactivado (contenido, cifras y vacantes visibles) y teclado (el primer Tab llega a «Saltar al contenido»).
- **Peso de carga inicial (sin videos):** ≈100 KB (Contacto) a ≈380 KB (Talento) con gzip estimado. Los videos usan `preload="none"` y no se descargan hasta reproducirlos.

### Problemas que se encontraron y corrigieron durante la revisión
- El simulador robaba el foco al cargar la página.
- Al avanzar de pregunta, la tarjeta podía quedar parcialmente bajo la cabecera fija (ahora se mantiene a la vista).
- Los enlaces de las respuestas de NEXA quedaban ocultos al aparecer las sugerencias.
- NEXA no reconocía «área legal» ni expresiones como «me siento muy ansioso».
- Las transiciones nativas entre páginas (View Transitions) lanzaban un error no capturado en la consola; se sustituyeron por un fundido de entrada.

## Decisiones de diseño y sus límites

- **Texto justificado:** es un requisito del proyecto (v4) y se aplica a los párrafos largos con separación silábica automática. Las pautas WCAG de nivel AAA (criterio 1.4.8) recomiendan no justificar el texto; el sitio apunta al nivel AA, por lo que sigue siendo una decisión consciente.
- **Videos:** los videos reales necesitan subtítulos y transcripción (criterio 1.2.2, nivel A). **Siguen pendientes.**
- **Mapa emocional, simulador y quiz:** son herramientas educativas; no diagnostican ni evalúan profesionalmente, y no guardan las respuestas ni piden datos personales. Esto se indica en pantalla.
- **NEXA:** responde solo con información de los documentos del proyecto; ante temas de malestar emocional orienta a ayuda profesional y no intenta atender el caso.

## Qué falta (no se pudo automatizar)

- Probar en celulares reales (Android y iPhone) y en Firefox y Safari: solo se probó en Chromium.
- Prueba de usabilidad con al menos 5 personas ajenas al equipo.
- Revisar con lector de pantalla (NVDA, VoiceOver o TalkBack).
- Subtítulos (archivo .vtt) y transcripción de los videos.
- Confirmar los nombres del organigrama (en la imagen original aparece «Oficina de pesos y fiscalidad», probable errata) y la frase truncada del objetivo de Capital Humano en el organigrama funcional.
- Revisión del contenido educativo (cápsulas, mitos, quiz y mapa emocional) por la docente o el equipo.
- Verificar el número de la Línea de la Vida (800 911 2000) antes de publicar.
- Contenido real para *Entrevista con expertos*, *Investigaciones* y *Datos curiosos*.

## Antes de cada actualización

1. Ejecutar `python3 qa/check_links.py`.
2. Revisar la página en celular y en computadora (incluido el organigrama y NEXA).
3. Subir los cambios con `git add .`, `git commit` y `git push`.
