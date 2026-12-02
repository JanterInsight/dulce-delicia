# PENDIENTES-ALPHA — Dulce Delicia

> Todo lo dejado preparado pero NO construido en la beta. Cada punto tiene su
> marca `TODO(alpha)` en el código. Fuente: `BETA-GUIDE.md`.

## 🚫 No construido en la beta (preparado para alpha)

| # | Capacidad | Dónde está la marca | Cómo añadirlo después |
|---|-----------|---------------------|-----------------------|
| 1 | **Fotos reales del negocio** | `index.html` (galería): `<!-- TODO(alpha): reemplazar por fotos reales -->`; `index.html` nota de ilustraciones de referencia | Reemplazar `assets/images/galeria-*.svg` y `hero-cake.svg` por fotos reales (referencia: anuncio Revolico). Mantener `width`/`height` y `loading="lazy"` |
| 2 | **CMS / edición de contenido** | `data/negocio.json` (fuente de datos) + `js/main.js` (fetch → bind) | Migrar `data/negocio.json` a API/CMS; `js/components/whatsapp.js` y `form.js` ya leen todo del config |
| 3 | **Reservas / citas online** | `index.html` (sección contacto): `<!-- TODO(alpha): integrar calendario de reservas -->` en el bloque 50/50 | Añadir contenedor de calendario en la sección Sobre nosotros (bloque `.reserva`) |
| 4 | **Pagos / e-commerce** | `index.html` (servicios) y `data/negocio.json` (`servicios`) | Las tarjetas-etiqueta admiten precio/talla; `data/negocio.json` ya modela `servicios` como lista |
| 5 | **Blog / noticias** | Estructura de carpetas con `js/` modular + rutas HTML | Crear `noticias.html` reutilando `css/` y `js/` |
| 6 | **Multi-idioma (i18n)** | `js/components/*.js` (mensajes agrupados en objetos, no hardcodeados) + `data/negocio.json` | Extraer strings a `data/i18n/*.json` |
| 7 | **Google Analytics** | `index.html` `<head>` | Insertar snippet tras `<link rel="stylesheet" ...>` |
| 8 | **Testimonios reales** | — (sección omitida: no hay reseñas verificadas) | Añadir sección solo con reseñas reales |
| 9 | **Correo del negocio / redes sociales** | `index.html` (footer): `<!-- TODO(alpha): añadir correo, horario y redes -->`; `data/negocio.json` (`email`, `redes`, `horarioPendientes`) | Al confirmar: rellenar JSON + HTML; el formulario pasa a `"destino": "mailto"` automáticamente |
| 10 | **Horario** | `index.html` (tarjeta Horario): `<!-- TODO(alpha): añadir horario real -->`; JSON-LD `openingHours` | Rellenar tarjeta + añadir `openingHours` al JSON-LD |
| 11 | **Dominio propio** | `README.md` (pasos CNAME documentados) | `dulcedelicia.online` está en venta y NO pertenece al negocio: comprar y añadir `CNAME` |
| 12 | **og:image optimizada** | `index.html` (`og:image`) | Exportar PNG/JPG definitivo cuando existan fotos reales |
| 13 | **Rendimiento extremo** | Buenas prácticas aplicadas desde el inicio (lazy, async, cero dependencias) | Minificar CSS/JS opcional; convertir SVGs a WebP/AVIF si el tamaño crece |

## ✅ Completado en la beta

- MVP completo (header, hero, cinta de especialidades, servicios, sobre nosotros, galería con lightbox, contacto + mapa, footer, WhatsApp flotante)
- Formulario con validación nativa y envío por WhatsApp con mensaje prellenado
- Datos del negocio en `data/negocio.json` consumidos por `js/main.js`
- SEO: title, description, OG, JSON-LD LocalBusiness, favicon
- Responsive verificado (360 / 768 / 1440) y accesibilidad AA (contraste, foco, labels, aria)
- `404.html`, `robots.txt`, README con pasos de despliegue