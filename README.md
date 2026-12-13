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
