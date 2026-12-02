---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief — dulce-delicia (index.html)

## Scope and visitor mode

Persuade. Landing page única (SPA de una página) para el negocio Dulce Delicia (repostería, La Habana). El visitante decide y actúa: encargar por WhatsApp.

## Audience, job, action, proof, constraints

- Audiencia: clientes finales en La Habana (móvil, WhatsApp-first) + la propietaria evaluando la demo beta.
- Job: ver si este negocio hace cakes/postres para su celebración y cómo contactarlo.
- Acción (en su forma funcional): CTA WhatsApp con mensaje prellenado (`wa.me/5356138878`), visible en hero, en nav y como botón flotante.
- Prueba: los servicios reales del negocio (cakes personalizados, sabores, diseños, mensajería toda La Habana, reserva 50/50), galería de trabajos, puntos de recogida.
- Restricciones: vanilla HTML/CSS/JS sin frameworks ni build; cero dependencias obligatorias; AA contraste; GitHub Pages en subruta; nada inventado (campos pendientes marcados).

## Chosen direction and memorable moment

Mundo: **"Dulce envuelto"** — la página es un regalo de celebración envuelto en papel de regalo cubano: bandas de cinta (ribbons) que estructuran secciones, etiquetas de regalo (gift tags) como tarjetas de servicios, sellos circulares de pastelería, tipografía de letras de cake-topper.

Momento memorable: la franja densa de especialidades (cinta de créditos) bajo el hero y las tarjetas-etiqueta colgantes con su cordón.

## Direction contract

THESIS: La web es un regalo envuelto: papel de regalo, cintas y etiquetas, no una plantilla con colores pastel. Rechaza la landing genérica (headline centrado + fila de cards iguales) y el cliché del rubro (crema + serif alta + terracota).

OWN-WORLD: Papel de regalo vainilla (`--color-bg: #FFF6E9`) con patrón de moños/lunares frambuesa dibujado en SVG data-uri; tinta cacao (`#3B1F2B`), frambuesa primaria (`#D6336C` display / `#C2185B` texto seguro AA), verde WhatsApp profundo (`#0C7A57`) único color de acción; cinta estructural = banda frambuesa/cacao con extremos plegados (clip-path); tipografía Caprasimo (display, cake-topper) + Nunito Sans (cuerpo); sellos circulares sellados por sección.

STORY: El visitante entiende en una línea qué vende (cakes y postres personalizadas para celebraciones), ve la prueba (servicios reales + galería + mensajería + reserva 50/50) y actúa por WhatsApp con mensaje prellenado. La propietaria ve su negocio elevado y contactable.

FIRST VIEWPORT: Franja superior de papel de regalo tenue; a la izquierda el H1 "Cakes y postres personalizados para tus celebraciones" (Caprasimo, cacao), subtítulo con mensajería a toda La Habana, CTA verde WhatsApp "Escríbenos por WhatsApp" + enlace secundario "Ver galería"; a la derecha el pastel ilustrado (SVG autorizado, capa sobre capa con rosetas de merengue) sobre un plato de pie, confeti de papel de regalo. Bajo el hero, banda-cinta ancha frambuesa con las especialidades en densa tira de créditos. Nav sticky arriba con wordmark + sello DD y CTA WhatsApp.

FORM: Dirección asignada 6 de la lista fundamentada (mundo del envoltorio de regalo de celebración); raises aplicados desde challengers declined: (A) del tensegrity — el sistema 50/50 como motivo de dos mitades en equilibrio; (B) del shibuya sleeve — la cinta densa de especialidades en vez de cards iguales; (C) del village coffeehouse — sellos circulares por sección en vez de números.
seed:510275fcc6a9facc

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Unresolved decisions

- Datos pendientes de la clienta (persona a cargo, email, horario, redes): marcados "Pendiente de confirmar con el cliente"; TODO(alpha) donde corresponda.
- Fotos reales: ilustraciones SVG autorizadas como placeholders etiquetados; TODO(alpha) reemplazar por fotos reales (referencia: anuncio Revolico).
- og:image: PNG generado (ilustración, sin texto) con sidecar de procedencia.

## Build path

code-led (sesión no guardada: el usuario indicó "procede" sin ronda de decisión; no se escribe buildPath en config).
