# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: static HTML5 + CSS3 + JavaScript (ES6+) vanilla, sin frameworks ni build (regla dura del SPEC.md). Despliegue: GitHub Pages. Google Fonts permitido con `display=swap` y fallback al sistema; cero dependencias obligatorias.

## Users

Primarios: clientes finales de Dulce Delicia en La Habana (consumidores que encargan cakes y postres personalizados para celebraciones). Escenario real: planifican un cumpleaños, boda o celebración; entran desde el móvil (mercado WhatsApp-first en Cuba); necesitan ver productos, generar confianza y contactar rápido.

Secundario (audiencia oculta): la propietaria del negocio, que evalúa la demo beta para decidir comprar la web real.

## Product Purpose

Página web beta de demostración del negocio Dulce Delicia: demo funcional para mostrar a la clienta/propietaria y cerrar la venta. Éxito = la propietaria ve reflejados sus servicios reales, el link de WhatsApp funciona y la URL pública carga rápida en móvil.

## Positioning

Mecanismo: escaparate visual de cakes y postres personalizados con contacto directo por WhatsApp, mensajería a toda La Habana y sistema de reserva 50/50. Lo que un competidor no copia: es la vitrina real del negocio, con sus sabores, diseños y puntos de recogida.

## Operating Context

La Habana, Cuba. Conectividad móvil limitada: el sitio debe pesar poco, cero dependencias externas, móvil-first. Puntos de recogida: Habana Vieja, Arroyo Naranjo y Boyeros. El negocio anuncia en Revolico (10 fotos en el anuncio, no en el repo). No tiene web propia. El dominio dulcedelicia.online está en venta y NO pertenece al negocio.

## Capabilities and Constraints

Capacidades (MVP beta): header/nav sticky + menú hamburguesa; hero; servicios (5 del informe); sobre nosotros; galería con lightbox vanilla; contacto + mapa embebido de Google Maps; formulario vía mailto/Formspree con validación nativa y feedback inline; botón flotante de WhatsApp (`wa.me/5356138878`); footer; SEO (title, description, OG, JSON-LD LocalBusiness); favicon. Contenido servido desde `data/negocio.json`.

Restricciones: vanilla estricto; Lighthouse Performance > 90 y Accessibility > 90; contraste AA (4.5:1); responsive 360/768/1440; español cubano natural; GitHub Pages bajo subruta `/dulce-delicia/` (repo JanterInsight/dulce-delicia).

## Brand Commitments

Nombre: Dulce Delicia. Idioma: español cubano natural. Teléfono/WhatsApp: +53 5 6138878 (`wa.me/5356138878`). Terminología del negocio que debe respetarse: "cakes y postres personalizados", "variedad de sabores", "diseños personalizados", "mensajería a toda La Habana", "sistema de reserva 50/50". Paleta sugerida por el SPEC: tonos cálidos (rosa pastel, melocotón, vainilla o lavanda suave).

## Evidence on Hand

- `SPEC.md` y `BETA-GUIDE.md` en la raíz del repo: brief completo (fuente: informe_1.json, no incluido en el repo).
- 10 fotos de referencia en anuncio de Revolico (no descargadas; no propias).
- Pendientes de confirmar con la clienta (NO inventar, marcar como "Pendiente de confirmar con el cliente"): persona a cargo, email, horario, Facebook, Instagram, Telegram.

## Product Principles

1. Nada inventado: solo datos del informe/SPEC; lo pendiente se marca visiblemente como pendiente.
2. WhatsApp-first: todas las secciones empujan al WhatsApp; botón flotante siempre accesible.
3. Realidad cubana móvil: cero dependencias, carga rápida en redes lentas, probado en móvil real.
4. Demo que vende: la artesanía visual elevada demuestra lo que la clienta compraría.
5. Alpha-ready: contenido separado en `data/`, marcas `TODO(alpha)` y `PENDIENTES-ALPHA.md` para CMS, reservas online y e-commerce.

## Accessibility & Inclusion

Contraste AA (4.5:1 texto normal, 3:1 texto grande), navegación por teclado, `:focus-visible`, `aria-label` en botones de icono, labels en inputs, `alt` descriptivo y lazy loading en imágenes. Audiencia real incluye usuarias de edad en móviles pequeños.