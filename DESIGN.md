---
name: "Dulce Delicia — Dulce envuelto"
description: "Sistema visual de papel de regalo cubano para la web beta de Dulce Delicia: cintas, etiquetas de regalo y sellos de pastelería."
colors:
  wrapping-paper: "#FFF6E9"
  tag-paper: "#FFFDF8"
  cocoa-ink: "#3B1F2B"
  cocoa-soft: "#7A5A66"
  raspberry: "#C2185B"
  raspberry-bright: "#D6336C"
  raspberry-tint: "#FBE3EE"
  whatsapp-green: "#0C7A57"
  whatsapp-green-deep: "#0A6547"
  whatsapp-green-tint: "#E2F2EC"
  ribbon-band: "#571E33"
  ribbon-band-soft: "#8A3350"
  turquesa: "#2A9D8F"
  dorado: "#E9B44C"
  lila: "#B497BD"
  durazno: "#F4A261"
typography:
  display:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "clamp(2.25rem, 5.5vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.15
  body:
    fontFamily: "Nunito Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Nunito Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 800
    letterSpacing: "0.08em"
rounded:
  sm: "8px"
  md: "12px"
  tag: "14px"
  pill: "999px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.25rem"
  "6": "1.5rem"
  "8": "2rem"
  "10": "2.5rem"
  "12": "3rem"
  "16": "4rem"
  "20": "5rem"
  "24": "6rem"
components:
  button-whatsapp:
    backgroundColor: "{colors.whatsapp-green}"
    textColor: "#FFFFFF"
    typography:
      fontFamily: "Nunito Sans, system-ui, sans-serif"
      fontSize: "0.875rem"
      fontWeight: 800
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-whatsapp-hover:
    backgroundColor: "{colors.whatsapp-green-deep}"
    textColor: "#FFFFFF"
    typography:
      fontFamily: "Nunito Sans, system-ui, sans-serif"
      fontSize: "0.875rem"
      fontWeight: 800
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.cocoa-ink}"
    typography:
      fontFamily: "Nunito Sans, system-ui, sans-serif"
      fontSize: "0.875rem"
      fontWeight: 800
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-ghost-hover:
    backgroundColor: "{colors.cocoa-ink}"
    textColor: "{colors.wrapping-paper}"
    typography:
      fontFamily: "Nunito Sans, system-ui, sans-serif"
      fontSize: "0.875rem"
      fontWeight: 800
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  trust-chip:
    backgroundColor: "{colors.tag-paper}"
    textColor: "{colors.raspberry}"
    typography:
      fontFamily: "Nunito Sans, system-ui, sans-serif"
      fontSize: "0.8125rem"
      fontWeight: 800
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  gift-tag:
    backgroundColor: "{colors.tag-paper}"
    textColor: "{colors.cocoa-ink}"
    rounded: "{rounded.tag}"
    padding: "32px 20px 24px"
  form-field:
    backgroundColor: "{colors.tag-paper}"
    textColor: "{colors.cocoa-ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  specialties-ribbon:
    backgroundColor: "{colors.ribbon-band}"
    textColor: "#FFFFFF"
    padding: "32px 40px"
  section-seal:
    size: "52px"
---

# Design System: Dulce Delicia — Dulce envuelto

## Overview

**Creative North Star: "Dulce envuelto"**

La web de Dulce Delicia no es una plantilla con colores pastel: es un regalo de celebración envuelto en papel de regalo cubano. El suelo de la página es papel de regalo vainilla (`wrapping-paper`) con un patrón tenue de moños y lunares frambuesa dibujado en SVG; sobre ese suelo se apoyan objetos físicos del mundo del envoltorio — cintas estructurales con extremos plegados, etiquetas de regalo colgantes con su ojal y su cordón, sellos circulares de pastelería estampados al lado de cada título, y una cinta adhesiva dorada que sujeta los paneles blancos. La tinta de todo el sistema es cacao (`cocoa-ink`); la frambuesa es la marca; el verde WhatsApp es la acción.

La densidad es media y generosa: una sola columna de lectura en móvil, bloques amplios en escritorio, y un ritmo de secciones que alterna suelo de papel con paneles blancos enmascarados con washi tape. Nada es infinitesimal ni apretado: los radios arrancan en 8px, los botones son pastillas, los medallones de icono son círculos. La artesanía vive en los detalles del envoltorio (esquina plegada de la etiqueta, extremos en V de la cinta, anillo punteado del sello), no en gradientes ni efectos. El único movimiento continuo de la página es la flotación del pastel del hero; todo lo demás responde a la interacción.

Los rechazos visuales confirmados, heredados del contrato de dirección: la landing genérica (headline centrado + fila de cards idénticas), el cliché del rubro (crema + serif alta + terracota), los halos de sombra de offset cero, y cualquier color de acción que no sea el verde WhatsApp.

**Key Characteristics:**

- Papel de regalo vainilla como suelo, con patrón SVG de moños y lunares frambuesa a baja opacidad.
- La página entera habla en tinta cacao (`cocoa-ink`); cero negro puro, cero gris.
- Frambuesa de dos niveles: la brillante decora, la segura escribe.
- Un solo color de acción en todo el sitio: verde WhatsApp profundo.
- Cintas, etiquetas, sellos y washi tape como vocabulario estructural, no como adornos.
- Ilustraciones SVG planas con trazo cacao uniforme y paleta de celebración limitada.
- Movimiento orquestado único (la flotación del hero); el resto es respuesta de estado.

## Colors

La paleta es un papel de regalo comestible: suelo vainilla, tinta cacao, frambuesa de marca, verde de acción y una cuarteta de colores de celebración que solo vive dentro de las ilustraciones.

### Primary

- **Frambuesa segura — Raspberry Safe (`raspberry`, `#C2185B`):** el frambuesa que escribe. Color de marca para texto y acentos sobre papel: títulos con énfasis (`hero__title em`), taglines, chips de confianza, precios/porcentajes de la reserva, el "Ampliar" de la galería, el borde de error del formulario y el foco del floater. Mide 5.48:1 sobre `wrapping-paper` y 5.78:1 sobre `tag-paper`: acompaña texto normal con holgadura AA.
- **Frambuesa brillante — Raspberry Bright (`raspberry-bright`, `#D6336C`):** el frambuesa que decora. Se usa donde no hay texto pequeño que leer: patrón de fondo del papel de regalo, subrayado de nav en hover, selección de texto, relleno del pastel y el confeti en las ilustraciones, símbolos del sello. Con 4.31:1 sobre papel, se reserva para display y formas grandes (≥3:1); nunca reemplaza a `raspberry` en texto.
- **Frambuesa tierno — Raspberry Tint (`raspberry-tint`, `#FBE3EE`):** fondo suave para el medallón de icono de la etiqueta, el borde de los chips, la mitad 50% de la reserva y el degradado de la etiqueta destacada.

### Secondary

- **Verde WhatsApp profundo — WhatsApp Green (`whatsapp-green`, `#0C7A57`):** el único color de acción del sistema. Rellena todo CTA (botón del hero, nav, formulario, tarjetas de contacto, burbuja flotante), marca el foco (`:focus-visible` de 3px), el caret, el borde de éxito del formulario y los checks de "Sobre nosotros". Texto blanco sobre él mide 5.33:1 (verificado AA). Su hover (`whatsapp-green-deep`, `#0A6547`) es un paso más oscuro, jamás otro tono.
- **Verde tierno — WhatsApp Green Tint (`whatsapp-green-tint`, `#E2F2EC`):** fondo de los mensajes de estado OK y de los medallones de icono de contacto.

### Tertiary

La cuarteta de ilustración (`turquesa` `#2A9D8F`, `dorado` `#E9B44C`, `lila` `#B497BD`, `durazno` `#F4A261`) vive exclusivamente dentro de los SVG: capas de pastel, cajas de regalo, confeti, moños, velas y washis. Ninguno de los cuatro pinta interfaz (botones, enlaces, texto). El `dorado`, con un pie fuera de la ilustración, es la única excepción: las tiras de washi tape de los paneles y el hover de los enlaces del footer.

### Neutral

- **Papel de regalo — Wrapping Paper (`wrapping-paper`, `#FFF6E9`):** el suelo. Fondo del body con el patrón SVG de moños/lunares, texto del footer y de la cinta sobre `ribbon-band`, relleno de las rosetas de merengue en las ilustraciones.
- **Papel de etiqueta — Tag Paper (`tag-paper`, `#FFFDF8`):** la superficie de todos los objetos: etiquetas de regalo, chips, tarjetas de contacto, items de galería, panel del nav móvil, inputs del formulario, header traslúcido. Es el "blanco" del sistema; no existe `#FFFFFF` puro salvo en el texto sobre verde.
- **Tinta cacao — Cocoa Ink (`cocoa-ink`, `#3B1F2B`):** texto principal y único color de borde estructural (2px en etiquetas, tarjetas de contacto, galería, mapa, header, panel de nav móvil y contenedor del formulario). 13.84:1 sobre papel.
- **Cacao suave — Cocoa Soft (`cocoa-soft`, `#7A5A66`):** texto secundario, placeholders, intros de sección, notas del footer. 5.63:1 sobre papel y 5.93:1 sobre `tag-paper`.
- **Banda de cinta — Ribbon Band (`ribbon-band`, `#571E33`) y Banda suave (`ribbon-band-soft`, `#8A3350`):** frambuesa-cacao profundo de la cinta de especialidades y del footer. Texto vainilla sobre banda mide 11.97:1. `ribbon-band-soft` además tiñe el scrollbar del navegador.

### Named Rules (optional, powerful)

**The One-Action-Color Rule.** El verde WhatsApp (`whatsapp-green`) es el único color que significa "actúa". Todo lo que se puede tocar para encargar —botón, enlace, burbuja flotante, submit del formulario— es verde; nada más en la página lo es. Si un elemento nuevo necesita gritar "acción", se pinta de verde o no es una acción.

**The Two Raspberries Rule.** La frambuesa tiene exactamente dos temperaturas y nunca se intercambian: `raspberry` (`#C2185B`) cuando la frambuesa lleva texto (5.48:1 verificado); `raspberry-bright` (`#D6336C`) cuando decora formas grandes y fondos. Un texto frambuesa escrito con la brillante es un error de contraste, no una variante.

**The Paper-Ground Rule.** No hay blanco puro ni gris en el sistema: toda superficie es papel (`wrapping-paper` o `tag-paper`) y toda tinta es cacao. Los "grises" del sistema son cacao con alfa (`rgba(59,31,43,0.12)` en divisores y hairlines).

## Typography

**Display Font:** Caprasimo (con Georgia, serif como fallback) — la tipografía de letras de cake-topper: redonda, alta, festiva, de peso único (400).
**Body Font:** Nunito Sans (con system-ui / -apple-system / Segoe UI, sans-serif como fallback) — humanista sans, cuatro pesos reales en el build: 400, 600, 700, 800.
**Label/Mono Font:** no hay tercera familia. Las etiquetas son Nunito Sans 800 en versalitas con tracking abierto.

**Character:** un diálogo de dos voces. Caprasimo solo habla cuando hay celebración que nombrar (titulares, marca, los dos "50%"); Nunito Sans habla siempre que hay algo que explicar, conectar o pulsar. El peso 800 de Nunito sustituye al bold clásico y da al cuerpo la consistencia de un lazo bien tenso.

### Hierarchy

- **Display** (Caprasimo 400, `clamp(2.25rem, 5.5vw, 3.5rem)` — 36px mínimo, 56px máximo, line-height 1.15, tracking -0.01em): el H1 del hero, con la palabra "celebraciones" en frambuesa. Es el único tamaño fluido del sistema.
- **Headline** (Caprasimo 400, 2.25rem/36px, 1.15): títulos de sección (H2), con sello circular a la izquierda. `text-wrap: balance`.
- **Title** (Caprasimo 400, 1.375rem/22px, 1.15): títulos de tarjeta — etiquetas de regalo de servicios, tarjetas de contacto, títulos del footer, marca del header (1.375rem, line-height 1.05) y los "50%" de la reserva (2.25rem, line-height 1).
- **Body** (Nunito Sans 400, 1rem/16px, line-height 1.6): párrafos, intros de sección (60ch máx.), textos de etiqueta y tarjeta. Los párrafos se limitan a `--measure` 65ch con `text-wrap: pretty`.
- **Label** (Nunito Sans 800, 0.8125rem/13px, tracking 0.08em): la capa pequeña y segura del sistema — créditos de la cinta (versalitas), chips de confianza, botones (0.875rem/14px, tracking 0.01em), enlaces de nav (0.875rem, 700), etiquetas de formulario (0.875rem). La variante más ancha es el tagline de la marca: 0.8125rem, 800, versalitas, tracking 0.14em, en frambuesa.

### Named Rules (optional, powerful)

**The Cake-Topper Rule.** Caprasimo decora objetos de celebración: titulares, la marca y los números grandes (50%). Nunito Sans ejecuta la interfaz: botones, nav, formularios, chips, cuerpo. Si un texto funcional aparece en Caprasimo, perdió su trabajo; si un titular aparece en Nunito 800, perdió su fiesta.

## Layout

Mobile-first sobre una retícula de una columna que se abre en dos y tres columnas. El contenedor mide 1120px máximo con 20px de margen interior a cada lado; nada en la página toca el borde de la ventana sin ese colchón.

- **Ritmo de sección:** cada sección respira 64px arriba y abajo (`--space-16`), y 80px desde tableta (`--space-20`). El espacio sobre un título siempre supera al de debajo: la cabecera de sección (sello + título + intro) reserva 40px por debajo, y el intro añade solo 12px sobre el título.
- **Header:** sticky de 72px, por lo que el `scroll-padding-top` del documento es 88px (72 + 16): ningún ancla aterriza debajo de la cinta del header.
- **Hero:** una columna en móvil; a 640px se parte en 1.05fr / 0.95fr con 40px de canal — texto a la izquierda, pastel ilustrado a la derecha (520px máximo, centrado). Padding 64/48, que sube a 80/64 en escritorio (1024px).
- **Servicios:** malla de etiquetas 1 → 2 columnas (640px) → 3 columnas (900px) con 24px de canal; la etiqueta destacada (cakes personalizados) abarca doble columna desde 900px y lleva degradado hacia `raspberry-tint`.
- **Sobre nosotros y Contacto:** 1 → 2 columnas simétricas a 640px con 40px de canal. El bloque 50/50 es una rejilla interna de dos mitades exactas divididas por una línea discontinua de 2px.
- **Galería:** malla fluida `auto-fill minmax(200px, 1fr)` con 20px de canal — 2 columnas en móvil pequeño, hasta 5 en escritorio ancho.
- **Footer:** `auto-fit minmax(220px, 1fr)`, tres bloques (negocio, contacto, secciones) más una barra inferior de 1px con el aviso legal.
- **Breakpoints del build:** 640px (abrir hero y servicios), 900px (3 columnas de servicios, nav de escritorio, secciones de 80px), 1024px (hero máximo), 899px hacia abajo (nav hamburguesa en panel), 480px hacia abajo (el rótulo del WhatsApp flotante se oculta y queda solo el círculo).

## Elevation & Depth

Sistema híbrido pero disciplinado: las superficies son planas en reposo y la profundidad se gana en dos monedas — el papel (alternar suelo vainilla con paneles blancos enmascarados con washi tape) y la sombra solo cuando el objeto es interactivo o debe despegarse del suelo. No hay sombra decorativa permanente: etiquetas, tarjetas de contacto, items de galería y botones llevan `shadow-sm` en reposo y suben a `shadow-md` en hover; el header y la burbuja flotante usan sombra + desenfoque de fondo; la cinta y el footer, al ser bandas de color sólido, no llevan sombra alguna.

### Shadow Vocabulary (if applicable)

- **`shadow-sm`** (`0 1px 2px rgba(59,31,43,0.06), 0 6px 16px rgba(59,31,43,0.08)`): la sombra de reposo de todo objeto apoyado en papel — etiqueta de regalo, tarjeta de contacto, item de galería, botón, bloque 50/50, rótulo del flotante.
- **`shadow-md`** (`0 2px 4px rgba(59,31,43,0.08), 0 14px 28px rgba(59,31,43,0.12)`): respuesta a estado — hover de botón, hover de etiqueta e item de galería, panel de nav abierto, burbuja flotante.
- **`shadow-lg`** (`0 4px 8px rgba(59,31,43,0.12), 0 24px 48px rgba(59,31,43,0.18)`): reserva en la escala del build para elevaciones mayores; hoy solo aparece como techo del vocabulario.
- **`drop-shadow` filtrado** (`drop-shadow(0 18px 28px rgba(59,31,43,0.16))`): exclusivo del pastel ilustrado del hero, para que la ilustración parezca parada sobre el papel y no flotando en el vacío.

### Named Rules (optional, powerful)

**The Cocoa-Shadow Rule.** Toda sombra del sistema está teñida de cacao (`rgba(59,31,43,…)`), nunca de negro puro, y siempre es un par offset + blur — jamás un halo de offset cero. La excepción legítima es el anillo de foco (`box-shadow: 0 0 0 3px rgba(12,122,87,0.25)` de los inputs), que es un estado, no una elevación.

**The Flat-At-Rest Rule.** Las superficies de papel son planas. Solo llevan sombra los objetos que se pueden pulsar o que deben despegarse: botones, etiquetas, tarjetas, galería, flotante, header.

## Shapes

El lenguaje de formas es el del envoltorio de regalo, y tiene cuatro geometrías que se repiten sin mezclarse:

1. **La pastilla (`--radius-pill`, 999px):** todo lo que se toca. Botones, chips de confianza, rótulo del flotante, thumb del scrollbar, botones redondos del lightbox.
2. **La esquina de etiqueta (`--radius-tag`, 14px):** las tarjetas-objeto del sistema — etiqueta de regalo de servicios. Se distingue de la pastilla por su esquina superior derecha plegada: un triángulo de 20×20px en `raspberry-tint` que simula el doblez del cartón, más un ojal circular de 22px con borde cacao de 2px arriba a la izquierda, reforzado, por donde pasaría el cordel.
3. **La cartulina (`--radius-md`, 12px / `--radius-sm`, 8px):** tarjetas de contacto, items de galería, bloque 50/50, mapa, panel de nav móvil, imagen del lightbox (12px); inputs, skip-link y enlaces del nav móvil (8px). Ninguna arista del sistema baja de 8px.
4. **El corte de cinta (`clip-path` polygon):** la cinta de especialidades es la única figura recortada de la página — una banda de `ribbon-band` con extremos en V (26px de flecha a cada lado), como la cola de un ribbon físico. Ningún otro elemento se recorta; el rectángulo del ribbon es intencionalmente la excepción.

Formas recurrentes menores: los sellos de sección son círculos de 52px con anillo punteado cacao (`stroke-dasharray: 5 4`); los medallones de icono son círculos (52px en etiquetas, 48px en contacto) sobre tinte frambuesa o verde; las tiras de washi tape de los paneles son rectángulos de 96×26px rotados ±3°; la división del 50/50 es una línea discontinua de 2px.

### Named Rules (optional, powerful)

**The V-End Rule.** Los extremos en V son propiedad exclusiva de la cinta estructural. Si un bloque nuevo quiere parecer una cinta, se gana el clip-path; si no, se queda con sus esquinas de cartulina.

**The Pill Rule.** Si el usuario lo pulsa, es pastilla. Los únicos rectángulos pulsables del sistema son los inputs (8px, porque escriben, no se pulsan) y los items de galería (12px, porque son fotos enmarcadas).

## Components

### Buttons

- **Shape:** pastilla perfecta (`--radius-pill`), borde de 2px transparente, alto cómodo para el dedo (padding 12px/24px), peso 800 en 0.875rem con icono SVG de 20px y 12px de separación.
- **Primary (WhatsApp):** fondo `whatsapp-green`, texto blanco (5.33:1 verificado), `shadow-sm`, y en el estado hover/focus sube 2px con `shadow-md` y fondo `whatsapp-green-deep`; el active devuelve el translateY a 0. Es el botón del hero, del nav, del formulario y de las tarjetas de contacto — todos con mensaje de WhatsApp prellenado.
- **Secondary / Ghost:** transparente con borde cacao de 2px y texto cacao; al hover invierte a relleno cacao con texto papel, manteniendo la subida de 2px. Se usa una sola vez en la página ("Ver galería"), y por eso debe seguir siéndolo: es la voz tranquila junto al CTA verde.
- **Small:** misma forma con padding 8px/16px y texto 0.8125rem, para el nav.

### Chips

- **Style:** etiquetas de papel pequeñas — fondo `tag-paper`, borde de 2px en `raspberry-tint`, pastilla, texto frambuesa 800 en 0.8125rem, icono lineal de 16px. Son los tres sellos de confianza del hero (mensajería, diseños a medida, reserva 50/50).
- **State:** sin estado seleccionable; son afirmaciones, no filtros. La única variación es el foco por teclado (anillo verde global).

### Cards / Containers

- **Corner Style:** etiqueta de regalo 14px; cartulina 12px.
- **Background:** `tag-paper` para todo objeto; la etiqueta destacada añade un degradado vertical hacia `raspberry-tint`.
- **Shadow Strategy:** `shadow-sm` en reposo, `shadow-md` en hover (ver Elevation).
- **Border:** 2px sólido cacao en etiquetas, tarjetas de contacto, galería y mapa. La etiqueta añade su esquina plegada y su ojal.
- **Internal Padding:** etiqueta 32px/20px/24px (el extra superior deja sitio al ojal y al cordel); tarjeta de contacto 20px; item de galería sin padding, con barra de caption de 12px/16px y borde superior de 2px cacao al 12%.
- **Comportamiento:** la etiqueta de servicios flota en hover (`translateY(-6px) rotate(-0.4deg)`, 280ms); el item de galería sube 4px y su imagen se amplía 1.04 en 520ms con `cursor: zoom-in`.

### Inputs / Fields

- **Style:** fondo `tag-paper`, borde de 2px en `#D8C3CC` (cacao diluido, borde de reposo deliberadamente suave), radio 8px, padding 12px/16px, caret verde.
- **Focus:** el borde pasa a `whatsapp-green` y aparece un anillo de 3px verde al 25% (`box-shadow`); el `outline` global de `:focus-visible` (3px verde, offset 3px) sigue gobernando el resto de la página.
- **Error / Disabled:** el campo inválido recibe borde frambuesa + `aria-invalid="true"`, y su mensaje de error (rol `alert`, frambuesa 700, 0.875rem) se muestra bajo la etiqueta; el error se limpia mientras el usuario corrige. El estado global del formulario es una caja de borde completo + tinte (verde tierno con borde verde y texto `#053B29` en éxito; frambuesa tierno con borde frambuesa y texto `#6E0F36` en error) — nunca una barra lateral, nunca un `alert()`. El textarea crece solo en vertical desde 120px.
- **Validación:** nativa + propia (`novalidate` en el formulario); teléfono cubano de 8 dígitos con o sin +53, correo opcional, encargo mínimo de 10 letras; el foco salta al primer campo inválido.

### Navigation

- **Style:** header sticky de 72px, fondo papel al 92% con `backdrop-filter: blur(8px)` y borde inferior de 2px cacao. La marca es sello SVG de 42px + wordmark en Caprasimo con tagline en versalitas frambuesa (tracking 0.14em).
- **Default / Hover:** enlaces Nunito 700 de 0.875rem en cacao, con subrayado de 3px transparente que en hover/focus se tiñe de frambuesa brillante y el texto pasa a frambuesa segura.
- **Mobile treatment:** por debajo de 900px el header muestra una hamburguesa de 44×44 (barras de 2px que se cruzan en X al abrir, 160ms) y la nav se convierte en panel absoluto bajo el header: fondo `tag-paper`, borde 2px cacao, radio 12px, `shadow-md`, enlaces a bloque completo con fondo `raspberry-tint` al hover y CTA verde a ancho completo.
- **Comportamiento:** `aria-expanded` / `aria-controls` sincronizados; cierra con Escape, clic fuera o al elegir enlace, y devuelve el foco al toggle. Sin JS, el HTML arranca con `hidden` y el CSS muestra la nav en escritorio igual.

### Signature Components

**La Cinta de Especialidades (ribbon).** Banda estructural de `ribbon-band` con extremos en V (clip-path de 26px), padding 32/40, que bajo el hero lista las especialidades de la casa en una tira densa estilo créditos: Nunito 800, 0.875rem, versalitas, tracking 0.08em, separadores `·` en dorado. Es el momento memorable de la página: la promesa completa del negocio en una sola franja.

**La Etiqueta de Regalo (gift tag).** Tarjeta de servicio con ojal circular de 22px arriba a la izquierda, esquina plegada en frambuesa tierno, medallón de icono de 52px sobre tinte frambuesa, título Caprasimo y texto Nunito en cacao suave. Flota y gira levemente (-0.4°) en hover. La variante destacada (cakes personalizados) abarca doble columna y degrada hacia frambuesa tierno.

**El Sello de Sección (seal).** Círculo de 52px con anillo punteado cacao que estampa cada título de sección; el emblema interior cambia por sección (pastel frambuesa en Servicios, pastel turquesa en Galería, moneda partida 50/50 verde/tiza en Contacto) y siempre remata con un punto dorado. Es el relativador de números: las secciones no se numeran, se sellan.

**El Botón Flotante de WhatsApp (whatsapp-float).** Compañero permanente abajo a la derecha: burbuja verde de 56px con `shadow-md` (icono de 30px) más un rótulo-pastilla con borde verde que dice "Escríbenos por WhatsApp". Bajo 480px el rótulo desaparece y queda el círculo; al acercarse al footer (IntersectionObserver) el conjunto entra en estado compacto —rótulo oculto, burbuja de 44px— para no estorbar la lectura del footer.

**El Lightbox de Galería.** Diálogo modal a pantalla completa sobre fondo cacao al 92%: imagen centrada (máx. 720px, 72vh, radio 12px sobre fondo `tag-paper`), caption en papel, y tres botones redondos de 48px (cerrar, anterior, siguiente) con borde cacao que escalan 1.08 al hover. Foco atrapado entre los tres botones, Escape cierra, flechas navegan, el fondo se bloquea y el foco regresa al disparador.

**El Panel con Washi Tape.** Las secciones "Sobre nosotros" y "Contacto" se invierten a fondo `tag-paper` con hairlines cacao al 12% arriba y abajo, y dos tiras de washi tape dorado de 96×26px (opacidad 0.55, rotadas -3° y 2.5°) que "sujetan" el panel al papel de regalo. El bloque 50/50 vive dentro de estos paneles: dos mitades exactas, la primera en frambuesa tierno, divididas por línea discontinua, con los dos "50%" en Caprasimo frambuesa.

### Ilustración SVG (patrones)

Todas las ilustraciones son SVG planos construidos sobre la misma paleta y el mismo trazo, para que la galería completa se lea como un solo álbum:

- **Paleta de ilustración:** capas de pastel en `durazno` `#F4A261` y su claro `#F6C892`; rellenos y detalles en `raspberry`, `raspberry-bright`, `turquesa`, `dorado`, `lila`; rosetas de merengue y platos en `wrapping-paper` / `tag-paper`; velas y confeti en la tríada frambuesa-dorado-turquesa.
- **Estilo de trazo cacao:** cada figura se perfila con `stroke="#3B1F2B"` de grosor proporcional al viewBox (4px en las ilustraciones de 400–520, 6–7px en la portada OG de 1200×630), con `stroke-linecap="round"` y uniones redondas. No hay degradados dentro de las ilustraciones, ni sombras, ni segundas líneas: el borde cacao es la única regla de dibujo.
- **El halo:** cada sujeto se apoya en un círculo de fondo `#F9E3D9` (durazno pálido, opacidad 0.55–0.6) que lo separa del papel sin recortarlo.
- **El pastel:** siempre la misma construcción — capas de rectángulos redondeados (rx 10–14) con una franja de relleno arriba, una fila de rosetas (círculos de merengue en vainilla) por capa, y merengue de cima ondulado con tres puntos de vela en frambuesa, dorado y turquesa.
- **El confeti y los moños:** cuadrados rotados con rx 3–5 en los cuatro colores de celebración, lazos de moño como dos curvas `q` enfrentadas, y puntos sueltos. El mismo vocabulario decora el patrón de fondo del body (SVG data-uri en frambuesa al 7% y verde al 6%).
- **Decisiones conscientes:** (1) la portilla `og:image` es SVG autorizado (`assets/og-cover.svg`, 1200×630, sin texto) porque la generación de imágenes del harness falló; está marcada `TODO(alpha)` para exportar el PNG/JPG definitivo. (2) Las diez ilustraciones de galería son placeholders etiquetados `TODO(alpha)` (reemplazo por fotos reales, referencia: anuncio de Revolico) y sus captions lo dicen explícitamente ("— ilustración de referencia"). Ambas son decisiones de producto documentadas, no deuda accidental: el build es vanilla y sin dependencias, y la ilustración mantiene la promesa visual mientras llegan las fotos.

### Movimiento (reglas del build)

- **El único momento orquestado** es la flotación del pastel del hero: `hero-float`, 6s, `--ease-out`, `alternate infinite` — ocho píxeles de subida y ±0.6° de balanceo, más el drop-shadow que lo posa sobre el papel. Nada más en la página se mueve por sí solo.

**The Single Float Rule.** La página contiene exactamente una animación continua —la flotación del pastel del hero— y todas las demás son respuestas a estado de 520ms o menos. Si algo se mueve sin que el usuario lo haya pedido, perdió su lugar en este sistema.
- **Todo lo demás es respuesta de estado**, siempre con `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) y tres duraciones: `--dur-fast` 160ms (botones, enlaces, hamburguesa), `--dur-mid` 280ms (etiquetas, galería, flotante), `--dur-slow` 520ms (zoom de la imagen de galería).
- **`prefers-reduced-motion: reduce`** neutraliza la orquestación: las animaciones decorativas bajan a 0.01ms con una sola iteración, las transiciones casi desaparecen y el scroll suave pasa a automático. La página sigue siendo completamente navegable sin movimiento.

### Accesibilidad (prácticas aplicadas)

- **Contraste AA verificado en el build:** todo texto normal del sistema supera 4.5:1 sobre su fondo real — tinta cacao 13.84:1 sobre papel, cacao suave 5.63:1, frambuesa segura 5.48:1 (5.78:1 sobre `tag-paper`), blanco sobre verde WhatsApp 5.33:1, papel sobre banda de cinta 11.97:1, textos de estado 10.90:1/9.71:1. Los elementos de interfaz no textuales (bordes de tarjeta, anillo de foco) superan 3:1.
- **Foco visible:** `:focus-visible` global de 3px en verde WhatsApp con offset de 3px; los inputs sustituyen el anillo por borde verde + halo de 3px al 25%.
- **Teclado:** skip-link al contenido ("Saltar al contenido") que aparece al enfocar; menú móvil con `aria-expanded`/`aria-controls`, cierre con Escape y devolución de foco; lightbox con foco atrapado, flechas y Escape; formulario que lleva el foco al primer error.
- **ARIA aplicada:** `role="dialog"` + `aria-modal` en el lightbox, `role="alert"` en cada error de campo, `aria-live="polite"` en el estado del formulario, `aria-label` en todos los controles de icono (hamburguesa, cerrar/anterior/siguiente, burbuja flotante), `aria-hidden="true"` en las ilustraciones decorativas, `alt` descriptivos en las imágenes de galería y `loading="lazy"` con dimensiones explícitas.
- **Semántica:** un solo `h1`, secciones con `aria-labelledby`, formulario con `label` por campo y `autocomplete` nativo; el build funciona sin JS (nav visible por CSS en escritorio) y sin `data/negocio.json` (valores ya en el HTML).

## Do's and Don'ts

### Do:

- **Do** pinta toda acción de verde WhatsApp (`whatsapp-green`) —botón, enlace, burbuja, submit— y reserva la frambuesa para la marca y los acentos de contenido.
- **Do** escribe los textos frambuesa con `raspberry` (`#C2185B`) y usa `raspberry-bright` (`#D6336C`) solo en decoración y formas grandes.
- **Do** mantén las dos geometrías del envoltorio: pastilla para lo pulsable, esquina de etiqueta (14px + esquina plegada + ojal) para las tarjetas-objeto.
- **Do** dibuja nuevas ilustraciones con trazo cacao (`#3B1F2B`, round caps), paleta de celebración limitada (`turquesa`, `dorado`, `lila`, `durazno`) y el halo `#F9E3D9` detrás del sujeto.
- **Do** verifica contraste antes de estrenar color: texto normal ≥ 4.5:1 sobre su fondo real; elementos de interfaz ≥ 3:1.
- **Do** anima solo como respuesta de estado con `--ease-out` y las duraciones 160/280/520ms; si la animación es continua, que sea una sola por página.

### Don't:

- **Don't** introduzcas un segundo color de acción: si no es verde WhatsApp, no es un CTA.
- **Don't** uses blanco puro, negro puro ni grises: toda superficie es papel (`wrapping-paper`/`tag-paper`) y toda tinta es cacao.
- **Don't** bajes las esquinas de 8px ni recortes elementos con `clip-path` — los extremos en V son solo de la cinta estructural.
- **Don't** pongas Caprasimo en texto funcional (botones, nav, formulario, cuerpo): la voz de cake-topper es solo para titulares, marca y números grandes.
- **Don't** inventes sombras de halo (offset cero) ni sombras negras: toda elevación es un par offset + blur teñido de cacao, y solo sobre objetos interactivos.
- **Don't** sustituyas las ilustraciones placeholder por fotos sin reemplazar también sus captions y sus marcas `TODO(alpha)`, ni exportes la portilla OG a PNG sin actualizar el `og:image` del `head`.