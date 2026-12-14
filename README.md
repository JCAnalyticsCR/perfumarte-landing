# Perfumarte CR · Prototipo de landing

**Ver el prototipo:** abrí `index.html` (o `Perfumarte Landing.dc.html`) servido con cualquier servidor estático:

```bash
npx serve .
```

---

## Versión 3 (13 dic 2026)

- **Carrusel en movimiento:** los 10 perfumes pasan solos en bucle continuo (38 px/s), con desvanecido en los bordes; se pausa con el cursor, al tocar, con la rueda o con el foco del teclado, y se detiene fuera de pantalla. Respeta `prefers-reduced-motion`.
- **Catálogo general con filtro de estilo:** Todos · Para ella · Para él · Unisex, más rangos de precio y buscador. "Todos" intercala los tres estilos. Los perfumes sin precio publicado muestran "Consultar precio" y abren WhatsApp pidiendo el precio. Datos nuevos en `perfumarte-data.js` (`catalogoEl`, `catalogoUnisex`), tomados de las publicaciones de Facebook; **confirmar con el cliente precios y clasificación**.
- **Ubicación tipo tarjeta de boutique** (elegida entre dos propuestas): estado en vivo "Abierto ahora / Cerrado" con la hora de Costa Rica, horario con el día actual resaltado, rating de Google y mapa enmarcado.
- **Footer:** cierre de marca en Allura, columnas de contacto y redes, y sello "Elaborado por" con el logo de JC Analytics enlazado a jcanalytic.com.

## Versión 2 (13 dic 2026): cambios sobre el handoff original

El prototipo publicado ya no sigue al pie de la letra las secciones descritas más abajo; estas son las diferencias:

- **Menos scroll:** de ~6.800 px a ~3.900 px en escritorio. "Perfumes" pasa a carrusel horizontal con flechas; Khamrah y Dupes se unen en una sección con pestañas; Tenis y la promoción comparten una franja.
- **Catálogo "Para ella" reducido:** fondo negro con acento rosa, buscador (ignora tildes), filtros por rango y 12 resultados visibles con botón "Ver las N".
- **Todo es clicable:** cada tarjeta de perfume, Khamrah, dupe y fila del catálogo abre WhatsApp con el mensaje prellenado del producto (pestaña nueva).
- **Redes reales:** Facebook, Instagram y TikTok `@perfumaaartecr` en el header (escritorio) y el footer.
- **Ubicación real:** mapa de Google embebido sobre la ficha de Perfumarte CR (10.0196451, -84.2161836 · `2Q9M+VG`), botones "Cómo llegar" (Google Maps) y Waze, y horario de la ficha: lunes a sábado 9:30 a.m. a 5:30 p.m., domingo 9:30 a.m. a 3:30 p.m.
- **Prueba social:** franja de confianza con "★ 5,0 en Google · 37 reseñas" enlazada a la ficha.
- **Crédito:** "Elaborado por JC Analytics" en el pie.

# Handoff: Landing de Perfumarte CR ("Sala privada")

## Resumen
Landing de una sola página para Perfumarte CR, perfumería en Alajuela Centro (Costa Rica) que vende perfumes de diseñador, perfumes árabes y tenis originales. La venta se cierra por WhatsApp: cada sección termina en un enlace a WhatsApp con un mensaje prellenado.

## Sobre los archivos de diseño
Los archivos de esta carpeta son **referencias de diseño hechas en HTML**: un prototipo que muestra el aspecto y el comportamiento esperados. No son código de producción para copiar tal cual. La tarea es **recrear este diseño en el entorno del proyecto destino** (React, Next.js, Astro, Vue, etc.) con sus patrones y librerías. Si todavía no hay proyecto, elegir el framework más adecuado para una landing estática con buen SEO (por ejemplo Astro o Next.js) e implementarlo ahí.

`Perfumarte Landing.dc.html` usa un runtime propio del prototipo (`support.js`, etiquetas `<sc-for>`, `<sc-if>`, huecos `{{ }}` y atributos `style-hover`). Ese runtime **no se debe llevar a producción**; sirve solo para abrir el prototipo en el navegador y leer el marcado y los estilos en línea.

## Fidelidad
**Alta fidelidad.** Colores, tipografía, espaciados e interacciones son finales. Recrear la interfaz con precisión.

Abrir el prototipo: servir la carpeta con cualquier servidor estático (`npx serve .`) y abrir `Perfumarte Landing.dc.html`.

## Tokens de diseño

### Colores
| Rol | HEX |
|---|---|
| Negro base (fondo general, header, footer) | `#000000` |
| Carbón cálido (secciones alternas) | `#1C1A17` |
| Bronce oscuro (bordes, líneas, palabras de fondo) | `#392F1A` |
| Oro profundo | `#9C6E42` |
| Oro principal (títulos de apoyo, enlaces, bordes activos) | `#D5AF66` |
| Oro claro (precios, estado activo, hover) | `#FFE591` |
| Rosa catálogo (borde del catálogo "Para ella") | `#F6B1CA` |
| Blush (fondo "Para ella") | `#FEF5F8` |
| Gris perla (texto claro sobre negro, separadores) | `#EEE6E6` |
| Texto secundario sobre negro | `#cfc7b8` |
| Verde WhatsApp (solo botón flotante) | `#25D366` |

Degradado dorado: `linear-gradient(135deg, #9C6E42 0%, #D5AF66 50%, #FFE591 100%)`. Se usa en el botón principal, en la banda de promoción y como relleno de texto (`background-clip: text`) en la frase del hero.

### Tipografía
- **Montserrat** (Google Fonts, pesos 300 a 900): todo el texto.
- **Allura** (Google Fonts): solo acentos en script (frase del hero, nombre del producto activo, nombres de Khamrah, palabras de fondo).
- Antetítulos: 12px, peso 400 a 600, `letter-spacing: .34em`, mayúsculas, color `#D5AF66`.
- H2 de sección: `clamp(28px, 3.2vw, 36px)`, peso 700.
- Cuerpo: 13 a 16px, `line-height: 1.5` a `1.7`.
- Botones: 12 a 13px, peso 600 a 700, `letter-spacing: .12em` a `.14em`, mayúsculas.

### Espaciado y forma
- Ancho de contenido: `max-width: 1168px`, centrado. Margen lateral: `clamp(20px, 4.4vw, 56px)`.
- Padding vertical de sección: 80px.
- Esquinas: rectas en todo el sitio. Excepciones: arcos del hero (`border-radius: 999px 999px 0 0`) y botón flotante de WhatsApp (`999px`).
- Bordes: 1px `#392F1A` en reposo; `#D5AF66` o `#FFE591` en estado activo o hover.
- Sombra del arco activo: `0 30px 90px rgba(213,175,102,.4)`.

## Secciones

### 1. Header (fijo)
- `position: sticky; top: 0`, fondo `rgba(0,0,0,.92)`, borde inferior 1px `#392F1A`, padding vertical 12px.
- Izquierda: logotipo. Hoy es un recorte del archivo `img/p02.jpg` (1080×1080 sobre negro) con `mix-blend-mode: screen`. **Sustituir por el logo en SVG o PNG transparente cuando el cliente lo entregue.**
- Centro: enlaces ancla Perfumes (`#perfumes`), Colecciones (`#colecciones`), Tenis (`#tenis`), Ubicación (`#ubicacion`). 12px, peso 500, `letter-spacing: .18em`, mayúsculas, `#EEE6E6`; hover `#FFE591`.
- Derecha: botón "Atención privada" a WhatsApp. Borde 1px `#D5AF66`, texto `#D5AF66`, padding 11px 22px; hover: fondo `#D5AF66`, texto negro.

### 2. Hero "Sala privada" (interactivo)
Padding 52px arriba, 60px abajo, texto centrado, `overflow: hidden`. Capas de atrás hacia adelante:

1. **Bruma**: dos manchas difusas (`radial-gradient` + `filter: blur(40px/50px)`) en oro profundo y oro principal, que se desplazan lentamente (9 s y 11,5 s, ida y vuelta, `ease-in-out`).
2. **Fondo temático** (una de tres variantes, ver "Variantes del hero").
3. **Foco de luz**: `radial-gradient(560px circle at var(--mx) var(--my), rgba(213,175,102,.34), rgba(57,47,26,.3) 42%, transparent 72%)`. Sigue al cursor.
4. **Contenido**:
   - Antetítulo: "El arte de la fragancia · Alajuela Centro".
   - H1 en dos líneas (ver "Variantes del hero"). Línea 1: Montserrat 800, `clamp(20px, 2.4vw, 30px)`, `letter-spacing: .3em`, mayúsculas, blanco. Línea 2: Allura, `clamp(64px, 9.5vw, 120px)`, relleno con el degradado dorado.
   - **Fila de 6 arcos** (productos con índice 0, 1, 4, 5, 3, 9 de `productos`). Cada arco: ancho `clamp(100px, 13vw, 168px)`, proporción 168:290, `border-radius: 999px 999px 0 0`, borde 1px. Dentro va el flyer con `object-fit: cover`, `object-position` igual al campo `foco`, y `transform: scale(1.35)` con el mismo origen, para encuadrar la botella.
   - **Panel del producto activo**: etiqueta (11px, `#FFE591`, mayúsculas), nombre (Allura, `clamp(46px, 6vw, 76px)`, `#D5AF66`), marca (12px, `letter-spacing: .28em`), descripción (15px, máx. 560px), precio (22px, peso 700, `#FFE591`) y botón "Reservar el mío" (fondo degradado dorado, texto negro, padding 16px 34px).

**Comportamiento del hero**
- `mousemove` sobre el hero calcula la posición relativa del cursor y escribe cuatro variables CSS en el contenedor: `--mx`, `--my` (porcentaje, para el foco) y `--tx`, `--ty` (de -1 a 1, para el paralaje). No provoca re-render.
- La fila de arcos se inclina: `perspective(1200px) rotateY(calc(var(--tx) * 7deg)) rotateX(calc(var(--ty) * -5deg))`, transición `.25s ease-out`.
- Al pasar el cursor o tocar un arco, ese producto queda activo (estado `a`, por defecto 0):
  - Activo: `translateY(-22px) scale(1.16)`, `filter: brightness(1.05)`, borde `#FFE591`, sombra dorada.
  - Inactivo: escala 1, `filter: brightness(.38) saturate(.6)`, borde `#392F1A`.
  - Transición: `.55s cubic-bezier(.2,.8,.2,1)`.
- Cada arco flota: `translateY` de 0 a -12px y vuelta, duración 3,2 s a 5,1 s escalonada por índice, `ease-in-out`, infinito.
- El botón principal pulsa: `box-shadow` de `0 0 0 0 rgba(213,175,102,.55)` a `0 0 0 18px rgba(213,175,102,0)`, 1,9 s, infinito.
- Con `prefers-reduced-motion: reduce` no se ejecuta ninguna animación continua.
- En pantallas táctiles no hay cursor: el foco queda centrado y el producto activo cambia al tocar.

**Variantes del hero** (en el prototipo se cambian desde el panel Tweaks; en producción elegir una con el cliente)

Frase (H1):
| Opción | Línea 1 | Línea 2 (script) |
|---|---|---|
| Por defecto | Que todos pregunten | qué perfume llevas. |
| B | Tu aroma llega | antes que tú. |
| C | Hay aromas que | no se olvidan. |
| D (frase original de la marca) | Más que | perfumes. |

Fondo temático:
- **Notas olfativas** (por defecto): tres filas de palabras en Allura, `clamp(90px, 12vw, 150px)`, color `#392F1A`, que se deslizan en horizontal en sentidos alternos (70 s, 82 s y 94 s por vuelta, lineal, infinito). Cada fila repite su texto dos veces y se desplaza -50% para que el ciclo no tenga corte. Filas: "ámbar · vainilla · cedro · café · praliné · almizcle · lavanda", "canela · pistacho · coco · cuero · tabaco · jengibre · piña", "haba tonka · cítricos · iris · chocolate · geranio · caramelo". Tienen paralaje con el cursor (`translate(calc(var(--tx) * -24px), calc(var(--ty) * -12px))`).
- **Celosía árabe**: trama de rombos dorada (dos `repeating-linear-gradient` a 45° y -45° con paso de 34px, más puntos en las intersecciones) visible solo alrededor del cursor mediante `mask-image: radial-gradient(460px circle at var(--mx) var(--my), ...)`.
- **Bruma dorada**: 34 partículas de 2 a 4px, color `#FFE591` con resplandor, que suben 640px y se desvanecen (6 s a 11,4 s, escalonadas), como un perfume atomizado.

### 3. Franja de confianza
Tres celdas con borde `#392F1A`, texto 12px, peso 600, `letter-spacing: .24em`, mayúsculas, `#D5AF66`: "Original, siempre" · "Entrega en todo Costa Rica" · "Atención uno a uno por WhatsApp". Rejilla `repeat(auto-fit, minmax(240px, 1fr))`.

### 4. Perfumes (`#perfumes`)
- Antetítulo "La selección", H2 "Diez piezas de la casa".
- Rejilla `repeat(auto-fill, minmax(190px, 1fr))`, separación 36px vertical y 22px horizontal. Diez tarjetas.
- Tarjeta: flyer 4:5 dentro de un marco (borde 1px `#392F1A`, padding 7px, `filter: brightness(.72)`). Hover: borde `#FFE591`, `brightness(1.05)`, `translateY(-8px)`, transición `.45s`. Debajo: "N.º 01 · Marca" (10px, `#D5AF66`), nombre (16px, 700), descripción (12px, `#cfc7b8`), y una fila con precio (14px, 600, `#FFE591`) y enlace "Reservar →".
- Si el producto no tiene precio se muestra "Consultar precio".

### 5. Colección Lattafa Khamrah (`#colecciones`)
- Fondo `#1C1A17`. Dos columnas: imagen `img/p25.jpg` en marco dorado (borde 1px `#9C6E42`, padding 10px) y texto.
- Antetítulo "Colección destacada", H2 "Lattafa Khamrah".
- Cuatro fichas (EDP, Qahwa, Waha, Dukhan) en rejilla de 2 columnas con líneas de 1px `#392F1A`. Cada ficha: nombre en Allura 38px `#D5AF66`, sello opcional ("La más vendida" en Qahwa), texto de notas (13px), enlace "precio · Reservar →".

### 6. Dupes de lujo
- Antetítulo "Dupes de lujo", H2 "Lujo árabe al alcance de tus manos".
- Lista en 2 columnas. Cada fila: miniatura 64×80, nombre (16px, 700), "Inspirado en …" (13px, `#cfc7b8`), enlace "Reservar →". Separador superior 1px `#392F1A`.

### 7. Para ella (catálogo con filtro)
- Fondo `#FEF5F8`, texto `#1C1A17`.
- H2 "Para ella" y contador "N fragancias · toca una para pedirla por WhatsApp".
- Cinco botones de filtro por precio: Todos, Hasta ₡20.000, ₡20.000 a ₡35.000, ₡35.000 a ₡60.000, Más de ₡60.000. Activo: fondo `#1C1A17`, texto `#FFE591`. Inactivo: fondo blanco, texto `#1C1A17`, borde 1px `#1C1A17`.
- Lista en columnas CSS (`columns: 3 260px`) sobre panel blanco con borde `#F6B1CA`. Cada fila es un enlace a WhatsApp con nombre a la izquierda y precio en negrita a la derecha. 74 fragancias.

### 8. Tenis (`#tenis`)
H2 "Tenis originales", texto "Desde ₡35.000 en Adidas, Puma, Nike, New Balance y Asics.", botón "Pedí los tuyos por WhatsApp" (borde dorado) e imagen `img/p27.jpg` en marco dorado (máx. 340px).

### 9. Promoción (opcional)
Banda con el degradado dorado y texto negro: "Perfumes van… descuentos vienen: 15% en tu segundo perfume" (peso 800, mayúsculas) y botón negro "Escríbenos". Debe poder ocultarse; el cliente aún no confirma que la promoción siga activa.

### 10. Ubicación (`#ubicacion`)
Fondo `#1C1A17`. H2 "En el corazón de Alajuela Centro". Dirección: "Alajuela Centro, Calle 4, diagonal a Pollos Papi La Corte. Alajuela, Costa Rica, 20101". Línea "Horario: por confirmar". Botón "Cómo llegar" (Google Maps). A la derecha va un mapa embebido; en el prototipo es un marcador rayado porque falta el pin exacto.

### 11. Footer y botón flotante
- Footer: logo, WhatsApp, correo `info.perfumartecr@gmail.com`, "Facebook · Instagram · TikTok @perfumaaartecr" (enlazar a `facebook.com/perfumaaartecr`, Instagram `@perfumaaartecr`, TikTok `@perfumaaartecr`).
- Botón flotante de WhatsApp: `position: fixed`, abajo a la derecha (20px), fondo `#25D366`, texto negro, `border-radius: 999px`, padding 14px 22px. Visible en toda la página.

## Enlaces de WhatsApp
- Número: `+506 7213 8486` (pendiente de confirmar; un flyer muestra `7213 8483`).
- General: `https://wa.me/50672138486?text=Hola%20Perfumarte%2C%20quiero%20informaci%C3%B3n%20de%20un%20perfume`
- Por producto: `https://wa.me/50672138486?text=` + `encodeURIComponent("Hola Perfumarte, me interesa el [nombre]. ¿Tienen disponible?")`
- Tenis: mensaje "Hola Perfumarte, quiero información de los tenis originales".
- Mapa: `https://www.google.com/maps/search/?api=1&query=` + la dirección codificada.

## Estado
- `a` (número): índice del arco activo en el hero. Cambia con `mouseenter` o clic.
- `rango` (número): filtro de precio activo en "Para ella".
- Opciones de configuración (props en el prototipo): `frase`, `fondo`, `whatsapp`, `mostrarPrecios` (si es falso, todos los precios muestran "Consultar precio"), `promoActiva`.
- No hay llamadas a servidor. Todo el contenido está en `perfumarte-data.js`.

## Responsive
El prototipo ya es fluido: rejillas con `auto-fit` / `auto-fill`, tipografía con `clamp()` y header que se envuelve. Falta diseñar con detalle el móvil: en pantallas menores a 640px conviene convertir la fila de arcos en un carrusel horizontal con ajuste (`scroll-snap`) y el menú en un panel desplegable.

## Recursos
- `img/p02.jpg`: logo PerfumArte sobre negro (1080×1080).
- `img/p03.jpg` … `img/p58.jpg`: flyers publicados por la marca en Facebook (1080×1350 o 1080×1080). Traen texto, precio y QR dentro de la imagen. Para producción pedir al cliente o a SM Studio 22 las fotos de producto sin texto, idealmente la botella en PNG con fondo transparente; el efecto de los arcos mejora mucho con ellas.
- Fuentes: Montserrat y Allura desde Google Fonts.

## Pendientes con el cliente
- Confirmar el WhatsApp oficial (7213 8486 o 7213 8483).
- Horario de atención.
- Precios vigentes y los que hoy dicen "Consultar precio".
- Si siguen activas las promociones (15% en el segundo perfume, Prada a ₡70.000).
- Logo en vector o PNG transparente.
- Pin exacto de Google Maps.
- Revisar el uso de "dupe" e "inspirado en" junto a marcas de terceros (decisión comercial y legal del cliente).
- Validar la frase del hero; tres de las cuatro opciones son propuestas nuevas.

## Archivos
- `Perfumarte Landing.dc.html`: prototipo completo (marcado con estilos en línea y la lógica al final del archivo).
- `perfumarte-data.js`: productos, colección Khamrah, dupes, catálogo "Para ella" y rangos de precio.
- `support.js`: runtime del prototipo. No llevar a producción.
- `img/`: imágenes usadas.
