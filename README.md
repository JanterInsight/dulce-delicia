# Dulce Delicia — Web beta de demostración

Página web beta (demo de venta) para **Dulce Delicia**, negocio de cakes y postres
personalizados en La Habana. Stack: **HTML5 + CSS3 + JavaScript vanilla**, sin
frameworks ni pasos de build. Despliegue: **GitHub Pages**.

- URL pública: https://jantercaza.github.io/dulce-delicia-v2/
- Brief: `SPEC.md` · Cómo construir: `BETA-GUIDE.md` · Producto: `PRODUCT.md`
- Pendientes para la fase alpha: `PENDIENTES-ALPHA.md`

## Estructura

```
├── index.html            # Página única (todas las secciones)
├── 404.html              # Página de error para GitHub Pages
├── robots.txt
├── css/
│   ├── tokens.css        # colores, tipografía, espaciado, sombras
│   ├── base.css          # reset, tipografía base, utilidades
│   ├── components.css    # header, cintas, etiquetas, formulario, lightbox, WhatsApp, footer
│   ├── sections.css      # hero, servicios, sobre, galería, contacto, breakpoints
│   └── main.css          # importa los anteriores
├── js/
│   ├── main.js           # orquestación (ES module)
│   └── components/
│       ├── menu.js       # menú hamburguesa accesible
│       ├── gallery.js    # lightbox (teclado, foco atrapado)
│       ├── form.js       # validación + envío (WhatsApp / mailto)
│       └── whatsapp.js   # enlaces wa.me + botón flotante compacto
├── data/negocio.json     # datos del negocio (preparado para CMS)
├── assets/
│   ├── images/           # ilustraciones SVG (placeholders; TODO alpha: fotos reales)
│   ├── icons/            # favicon y sellos SVG
│   └── og-cover.png      # portilla Open Graph
└── PENDIENTES-ALPHA.md
```

## Verlo en local

Como usa módulos ES y `fetch` de JSON, ábrelo con un servidor estático:

```bash
# cualquier servidor estático sirve, por ejemplo:
npx serve .
# o
python -m http.server 8000
```

Abrir `index.html` con doble clic (`file://`) también funciona: los enlaces de
WhatsApp caen a los valores del HTML y la web sigue operativa.

## Despliegue en GitHub Pages (Opción A: rama main + /docs)

1. Crear el repo en GitHub (p. ej. `dulce-delicia-v2`).
2. Copiar el contenido de esta carpeta a la subcarpeta `docs/` del repo
   (o servir desde la raíz como fuente, si se prefiere).
3. En GitHub: **Settings → Pages → Deploy from a branch** → `main` → `/docs`.
4. Esperar el deploy y verificar: https://jantercaza.github.io/dulce-delicia-v2/

Todas las rutas son relativas (`./`), así que funciona igual en dominio propio.

## Dominio propio (alpha)

`dulcedelicia.online` está en venta y **no** pertenece al negocio. Cuando se
compre: añadir archivo `CNAME` con el dominio en la carpeta publicada y crear
los registros DNS que GitHub indique.

## Datos del negocio

Todo el contenido real sale de `data/negocio.json` (teléfono, mensaje de
WhatsApp, destino del formulario, puntos de recogida). Lo que la clienta aún no
ha confirmado (persona a cargo, correo, horario, redes) está marcado como
"Pendiente de confirmar con el cliente" — no inventado.