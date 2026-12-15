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

---

# Guía práctica: cómo añadir una sección nueva a la web

Esta guía explica, paso a paso y sin necesidad de saber programar mucho, cómo añadir una sección nueva a `index.html`. Todo lo que aparece aquí ya existe en la web: la guía solo explica cómo reutilizarlo.

**Regla de oro:** haz siempre una copia de seguridad de `index.html` antes de editarlo (por ejemplo `index_respaldo.html`) y prueba el resultado abriendo la web en el navegador antes de publicar nada.

## Resumen de los 3 sitios que se tocan

| Qué | Dónde está en `index.html` | Para qué sirve |
|---|---|---|
| La sección nueva | dentro de `<main>`, entre otras secciones | El contenido |
| Menú de escritorio | `<nav aria-label="Principal"><ul> … </ul></nav>` (arriba, en el `<header>`) | Enlace en la barra superior |
| Menú móvil | `<div class="sheet" id="sheet"><ul> … </ul></div>` | Enlace en el menú del teléfono |
| Índice | `<div class="idx" id="indice"> … <ol> … </ol>` (bajo la presentación) | Lista numerada de secciones |

Para buscarlos rápido, usa «Buscar» del editor con `id="sheet"`, `id="indice"` y `aria-label="Principal"`.

## Paso 1. Crear una sección normal (sin acordeón)

Una sección es un bloque `<section>` con un `id` y, dentro, un contenedor `wrap` (que le da los márgenes correctos):

```html
<section id="mi-seccion">
  <div class="wrap">
    <div class="rv">
      <p class="eyebrow" data-en="Small label">Etiqueta pequeña</p>
      <h2 data-en="A title with <em>emphasis</em>">Un título con <em>énfasis</em></h2>
      <p data-en="Text of the section.">Texto de la sección.</p>
    </div>
  </div>
</section>
```

Qué hace cada parte:
- `id="mi-seccion"`: el «nombre» de la sección. Sirve para que los enlaces puedan llegar a ella (paso 3).
- `class="wrap"`: centra el contenido y deja márgenes (igual que las demás secciones).
- `class="rv"`: hace que el bloque aparezca con una animación suave al verlo. Puedes usar `rv d1` o `rv d2` para que entre un poco más tarde.
- `eyebrow`: la etiqueta pequeña en mayúsculas sobre el título. `<em>` pone una palabra en cursiva.
- `data-en="..."`: **el texto en inglés**. Lo que va entre las etiquetas es el español. Si falta `data-en`, el texto se queda en español cuando se cambia a EN.
- Para un fondo ligeramente distinto (alternado), añade `class="alt"` a la `<section>`.

Dónde ponerla: en `<main>`, justo antes o después de otra `</section>`. El orden en el que la pongas es el orden en que se ve en la página.

## Paso 2. Convertirla en acordeón (plegable)

Se envuelve el contenido con tres capas y se añade un botón. Fíjate en que **el contenido original (`<div class="wrap">…`) queda dentro, sin cambios**:

```html
<section class="acc" id="mi-seccion">
  <button type="button" class="acc-h" id="acch-mi-seccion" aria-expanded="false" aria-controls="accb-mi-seccion">
    <span class="acc-l" data-en="My section">Mi sección</span>
    <span class="acc-s" data-en="Short subtitle">Subtítulo corto</span>
    <i class="acc-i" aria-hidden="true"></i>
  </button>
  <div class="acc-body" id="accb-mi-seccion" role="region" aria-labelledby="acch-mi-seccion">
    <div class="acc-clip"><div class="acc-pad">

      <!-- AQUÍ VA EL CONTENIDO NORMAL DE LA SECCIÓN (el <div class="wrap"> del paso 1) -->
      <div class="wrap">
        <div class="rv">
          <p class="eyebrow" data-en="Small label">Etiqueta pequeña</p>
          <h2 data-en="A title with <em>emphasis</em>">Un título con <em>énfasis</em></h2>
          <p data-en="Text of the section.">Texto de la sección.</p>
        </div>
      </div>

    </div></div>
  </div>
</section>
```

Qué hace cada parte:
- `class="acc"` en la `<section>`: le dice a la web «esta sección es plegable». **Es lo único que activa el comportamiento.**
- `<button class="acc-h">`: la barra con el título que se pulsa. Tiene tres piezas: `acc-l` (título, en grande), `acc-s` (subtítulo pequeño; se oculta en móvil) y `acc-i` (el círculo con «+»).
- `aria-expanded="false"`: indica «empieza cerrada». El código lo cambia solo a `true` al abrir.
- `acc-body` → `acc-clip` → `acc-pad`: las tres capas que permiten la animación de abrir y cerrar. **No las quites ni cambies sus nombres.**
- Los `id` del botón y del cuerpo siguen siempre este patrón (ver paso 3): `acch-` + id y `accb-` + id.
- Para que la sección **empiece abierta**, añade `open` a la clase y pon `aria-expanded="true"`: `<section class="acc open" …>`.
- Se pueden abrir varias a la vez: cada acordeón funciona de forma independiente.

No hace falta escribir JavaScript: el código que hay al final de `index.html` detecta solo todas las `section.acc`.

## Paso 3. Asignar un ID único (muy importante)

El `id` es el «nombre» de la sección y **no puede repetirse** en la página.

Reglas:
1. Solo minúsculas, números y guiones: `mi-seccion`, `restauraciones`, `exposiciones-2027`.
2. Sin espacios, sin tildes, sin ñ y sin símbolos (`/ ( ) & ' "`).
3. No empezar por un número (`2027-obras` ✗, `obras-2027` ✓).
4. Distinto de los que ya existen: `inicio`, `presentacion`, `indice`, `filosofia`, `editorial`, `iglesias`, `proyectos`, `portafolio`, `maestro`, `proceso`, `contacto`, `top`, `sheet`, `form`, `status`, `toast`, `lb`, `lbc`, `wa`, `hv`, `iglCards`.
5. Los otros dos `id` del acordeón se derivan del mismo nombre: `acch-<id>` y `accb-<id>`.

Cómo comprobar que no está repetido: busca en el editor `id="mi-seccion"`: debe aparecer **una sola vez**.

## Paso 4. Añadirla al índice

El índice es una lista numerada (`<ol>`) dentro de `<div class="idx" id="indice">`. Añade un `<li>` en la posición que quieras:

```html
<li><a href="#mi-seccion" data-en="My section">Mi sección</a></li>
```

- El número (1, 2, 3…) se pone **solo**: no lo escribas.
- `href="#mi-seccion"` debe coincidir **exactamente** con el `id` de la sección (con el `#` delante).
- Pon el orden del índice igual al orden de las secciones en la página.
- Con 7 elementos el índice se ve en 4 columnas en escritorio y 2 en móvil; con más elementos simplemente baja de línea.

## Paso 5. Añadirla al menú de escritorio y al menú móvil

Son dos listas distintas y hay que añadir el enlace en **las dos** (si no, aparece en una y falta en la otra).

Menú de escritorio (dentro de `<nav aria-label="Principal"><ul>`):

```html
<li><a href="#mi-seccion" data-en="My section">Mi sección</a></li>
```

Menú móvil (dentro de `<div class="sheet" id="sheet"><ul>`): el mismo `<li>` exactamente.

Consejos:
- Usa un nombre **corto** en el menú de escritorio (por ejemplo «Obras» en lugar de «Obras y proyectos»): la barra tiene poco espacio y con más de 8 enlaces puede apretarse. Prueba en una pantalla estrecha (ancho ~1000 px).
- No cambies el orden de los demás enlaces: solo añade el nuevo en su lugar.

## Paso 6. Hacer que los enlaces abran el acordeón

**No hay que hacer nada extra.** El código de los acordeones ya funciona así: cuando se pulsa cualquier enlace que empiece por `#` (del menú, del índice, un botón de la página…), la web mira si apunta a una sección `acc` y, si está cerrada, **la abre y baja hasta ella**. También funciona si alguien entra directamente con la dirección terminada en `#mi-seccion`.

Lo único que debes cuidar:
- Que el `href` del enlace sea idéntico al `id` (`href="#mi-seccion"` ↔ `id="mi-seccion"`).
- Que la `<section>` tenga `class="acc"`.
- Si la sección **no** es acordeón, el enlace funciona igualmente como un enlace normal (solo baja hasta ella).

Los enlaces de otros sitios o páginas (por ejemplo `proyecto.html`) pueden apuntar a `index.html#mi-seccion` y también abrirán el panel.

## Paso 7. Imágenes con carga diferida (lazy loading)

La carga diferida hace que la foto solo se descargue cuando está cerca de verse. Dentro de un acordeón cerrado, las fotos **no se descargan hasta que se abre** el panel, lo que mantiene la web rápida.

Ejemplo de una foto de galería (igual que las existentes: al pulsarla se abre en el visor ampliado):

```html
<figure class="shot" tabindex="0" data-full="mi-foto.jpg">
  <div class="frame">
    <img src="mi-foto.jpg" alt="Descripción breve de lo que se ve en la foto" width="1200" height="800" loading="lazy">
  </div>
  <figcaption><span class="ti" data-en="Photo title">Título de la foto</span></figcaption>
</figure>
```

Qué hace cada parte:
- `loading="lazy"`: **imprescindible** en toda imagen que esté dentro de un acordeón o fuera de la primera pantalla.
- `width` y `height` (en píxeles, los reales de la foto): evitan que el contenido «salte» cuando la imagen carga.
- `alt="..."`: descripción para personas que usan lector de pantalla y para el buscador. Descríbela con palabras reales de lo que se ve; no inventes datos (nombre de la obra, fecha, lugar) que no estén confirmados.
- `figure` con `data-full="archivo.jpg"` y `tabindex="0"`: es lo que activa el **visor ampliado** (lightbox). Si no quieres visor, usa un `<img>` suelto sin `figure`.
- `class="shot"` / `frame` / `ti`: estilos que ya existen para las fotos de la sección de obras. Para una galería distinta, copia el bloque de la sección que más se parezca a la que quieres y cambia solo las rutas y los textos.

Buenas prácticas con los archivos:
1. Guarda la foto en la carpeta de la web (o en una subcarpeta como `proyectos/nombre/`) y usa la ruta relativa: `src="mi-foto.jpg"`, no una ruta de tu computador.
2. Nombres de archivo sin espacios ni tildes: `vitral-san-jose.jpg`.
3. Formato JPG, ancho entre 1200 y 1600 px y peso aproximado de 150–400 KB.
4. Las imágenes del primer pantallazo (portada) **no** llevan `loading="lazy"`; en una sección nueva casi nunca es el caso.
5. Los videos: `preload="metadata"` (o `none`) y `poster="..."`; sin reproducción automática salvo decisión expresa.
6. Si la foto no es obra del maestro, indícalo en la leyenda (por ejemplo «Imagen de referencia · no es obra del maestro») y guarda su fuente y licencia en `IMAGENES.md`.

## Paso 8. Comprobar que todo funciona

Abre la web en el navegador (si es posible con un servidor local: `python3 -m http.server` en la carpeta y abre `http://localhost:8000`) y revisa:

**En ordenador**
1. La sección aparece en su lugar y no hay texto cortado ni espacios raros.
2. Si es acordeón: empieza cerrada, se abre y se cierra al pulsar la barra, y el «+» pasa a «−».
3. Abre otro acordeón sin cerrar el primero: ambos deben poder quedar abiertos.
4. Pulsa el enlace del menú superior y el del índice: deben abrir el panel (si está cerrado) y bajar hasta él, con la barra visible bajo el menú fijo.
5. Escribe `#mi-seccion` al final de la dirección y recarga: debe abrir el panel.
6. Cambia a EN con el selector de idioma: la barra, el título y los textos con `data-en` deben traducirse.
7. Fotos: se ven, el visor ampliado abre y cierra con la tecla Esc.
8. Navega con la tecla Tab: la barra del acordeón debe recibir foco y abrirse con Enter o espacio.

**En móvil** (o reduciendo la ventana a ~390 px de ancho, o con las herramientas del navegador, F12 → icono de teléfono)
1. No hay barra de desplazamiento horizontal.
2. Se abre el menú «Menú» y el enlace nuevo está y funciona.
3. El índice se ve en 2 columnas y los enlaces se pueden pulsar con el dedo.
4. El subtítulo pequeño de la barra se oculta, pero el título sigue legible.
5. Las fotos se ajustan al ancho y no se deforman.

**Comprobación técnica rápida (opcional)**: abre la consola del navegador (F12 → Console). No debería aparecer ningún mensaje en rojo. Y en la pestaña «Red/Network», con el panel cerrado, las fotos del panel no deben aparecer; al abrirlo, sí.

## Errores frecuentes y cómo resolverlos

| Síntoma | Causa probable | Solución |
|---|---|---|
| El enlace no abre el acordeón | `href` distinto del `id`, o falta `class="acc"` | Revisa que coincidan letra por letra |
| El enlace baja a un sitio equivocado | Dos secciones con el mismo `id` | Deja un solo `id` por sección |
| La barra no se anima o no responde | Falta alguna de las tres capas (`acc-body`, `acc-clip`, `acc-pad`) | Copia de nuevo el bloque del paso 2 |
| Aparece en el menú de escritorio pero no en móvil | Se olvidó la lista `#sheet` | Añade el `<li>` también ahí |
| El texto inglés no cambia | Falta `data-en` en ese elemento | Añádelo (el español va entre las etiquetas) |
| La foto aparece de golpe y salta el contenido | Faltan `width`/`height` | Añade las medidas reales de la foto |
| El visor no abre la foto | Falta `data-full` o la ruta es incorrecta | Revisa la ruta del archivo |

## Qué NO hay que tocar

- Las clases `acc-h`, `acc-l`, `acc-s`, `acc-i`, `acc-body`, `acc-clip`, `acc-pad`.
- El bloque de JavaScript que dice `v15: acordeones` (al final de `index.html`).
- Las páginas de iglesias (`proyecto.html`, `proyectos.js`): se editan siguiendo la sección «Cómo añadir una iglesia nueva», más arriba en este mismo README.
- Los respaldos (`RESPALDO_*.zip`, `index_*.html` de respaldo).
