# Rubén Darío López · Vitralista — MAQUETA v11 (no publicada)

Sitio estático (HTML, CSS y JavaScript, sin instalación). Español e inglés.

## Qué cambió respecto a la v5
- Nueva sección "Proyectos en iglesias" en la página principal (menú: Iglesias).
- Nueva página `proyecto.html` (una sola plantilla) que muestra cada iglesia: portada, nombre, lugar, introducción, ficha, galería ampliable y navegación.
- Dos proyectos: Iglesia Congregación San Pablo (Bogotá, 6 fotos) y Catedral de Chía (8 fotos), en `proyectos/`.
- Corrección: el idioma elegido ahora se recuerda al recargar (antes se perdía).

## Cambios de la v11
- «El arte del vitral» queda sin fotos sobre el fondo.

## Cambios de la v10
- Se retiró la imagen de referencia de reflejos en «El arte del vitral».

## Cambios de la v9
- Presentación en verde noche liso, como en la v6.
- Foto de la Catedral de Chía y fotos de «El arte del vitral» con bordes difuminados.

## Cambios de la v8
- Fondos oscuros en toda la página; luz lateral y reflejos en CSS.
- `fondo-presentacion.jpg`, `fondo-iglesias.jpg`, `fondo-contacto.jpg`: versiones difuminadas de fotos del proyecto. Para cambiarlas, reemplazar el archivo con el mismo nombre (basta una imagen desenfocada de unos 700 px).

## Cambios de la v7
- Secciones claras y fotografías en presentación, arte, proceso y contacto.
- Imágenes provisionales registradas en `IMAGENES.md`.

## Cómo añadir una iglesia nueva
1. Crear una carpeta en `proyectos/` con sus fotos.
2. Copiar un bloque dentro de `proyectos.js` y cambiar textos y fotos.
No hay que tocar el diseño. Los datos desconocidos se dejan en `null` y la página muestra "Por confirmar".

## Estado
Maqueta conceptual para presentar al maestro. No está lista para publicación definitiva.
Pendiente de confirmar con el maestro: autoría y participación en cada proyecto, año, técnica y medidas, licencia de los clips de portada, correo de contacto y envío real del formulario.

## Cambios v12 (sobre tu v11)
- Nueva sección `#filosofia` con el texto textual "El arte del vitral: luz, arte y trascendencia" (ES/EN). El menú "El vitral" apunta ahí; `#editorial` se conserva.
- Trayectoria: 35 años, Colombia · Estados Unidos · Panamá, especialidad religiosa (en `#presentacion` y `#maestro`). Equipo de trabajo descrito sin atribuir todo a Rubén.
- 4 iglesias nuevas (cada una con 1 foto por ahora): `cajica`, `capilla-carcel-de-barne`, `duitama`, `florian` en `proyectos/` y `proyectos.js`. Para añadir fotos: copiar el archivo a su carpeta y agregar una línea en `photos`.
- Proceso: se conservan las imágenes de referencia de Corte, Pintura y Soldadura (etiquetadas) y debajo van los videos reales (carpeta `proceso/`): corte x2, pintura, cocción, encintado (foto) y soldadura. Corto cinematográfico `proceso/reel-proceso.mp4` (30 s, vertical) arriba de la sección. Instalación: pendiente de grabación real.
- Respaldo del original: `RESPALDO_v11_original.zip` (fuera de esta carpeta).
- Nada está publicado.

## Cambios v13 (Fase 1 del refinamiento)
- Quitada la regla CSS que pintaba de amarillo la primera letra de «El vitral religioso…» (la "E" ahora es marfil como el resto).
- Presentación: cuerpo ligeramente menor en móvil, mejor separación entre párrafos, y los datos (35 años, Colombia, Estados Unidos, Panamá) en cuadrícula 2x2 en móvil / una fila en escritorio.
- Guarda ornamental `guarda.svg`: extraída del vector original de `logo.svg` (mismos trazos, sin redibujar), en marfil al 50 % de opacidad. Se usa en 3 sitios: bajo el título de la filosofía, al comienzo de «El maestro» y encima del formulario de contacto. Clase CSS: `.orn` (+ `.sm` o `.mid`).
- Corregido un detalle: la nota «Próximamente» de la instalación se superponía en móvil.
- Fase 2 (película del proceso) NO se ha tocado: se conservan todos los videos individuales y el corto anterior.

## Cambios v14
- «El arte del vitral: luz, arte y trascendencia»: añadida una banda con un detalle de un vitral del maestro (`obra-03.jpg`, Cristo resucitado), recortada y con bordes que se funden en el fondo oscuro.
- Proceso: quitados los videos individuales de cada etapa. Queda un solo video (el corto del proceso, con controles y sin reproducción automática). Las etapas conservan las imágenes de referencia ya etiquetadas; Cocción y Encintado usan una foto fija real. Los archivos `proceso/clip1..5.mp4` se conservan en la carpeta por si se necesitan; ya no se cargan en la página.

## Cambios v15
- **30 años** (antes 35) en la presentación (texto y dato destacado) y en la ficha de «El maestro».
- **Banderas** vectoriales (Colombia, Estados Unidos, Panamá) junto al nombre de cada país: clases CSS `.fl .fl-co/.fl-us/.fl-pa` (SVG incrustado, sin servicios externos).
- **Acordeones**: Iglesias, Obras y proyectos, Portafolio, El maestro y Proceso empiezan plegados; se pueden abrir varios a la vez. El contenido sigue en la página (no se elimina) y se abre con los botones, con el índice, con el menú o con un enlace `#seccion`. Para plegar otra sección: añadir la clase `acc` y el bloque `acc-h`/`acc-body` como en las existentes.
- **Índice** bajo la presentación (`#indice`).
- Respaldo del estado anterior: `RESPALDO_v14_estado_actual.zip`. Las páginas de las iglesias (`proyecto.html`, `proyectos.js`) no se tocaron.
- Pendiente: franja de video entre Filosofía y El vitral (esperando clips y fuentes).
