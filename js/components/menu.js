/* ==========================================================================
   menu.js — Menú hamburguesa accesible para móvil (< 900px).
   - Estado inicial sincronizado con el viewport: en móvil arranba cerrado,
     en escritorio la nav es visible siempre.
   - Cierra con Esc, click fuera o al elegir un enlace; devuelve el foco.
   - Sin JS: el HTML arranca con hidden y el CSS lo muestra en escritorio.
   ========================================================================== */

export function initMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#nav-menu");

  if (!toggle || !nav) return;

  let isOpen = false;

  const isMobile = () => window.matchMedia("(max-width: 899px)").matches;

  // Estado visible = escrito en el atributo hidden
  const render = () => {
    const visible = isMobile() ? isOpen : true;
    nav.hidden = !visible;
    toggle.setAttribute("aria-expanded", String(isMobile() && isOpen));
  };

  const open = () => {
    isOpen = true;
    render();
    const first = nav.querySelector("a, button");
    if (first) first.focus();
  };

  const close = () => {
    if (isMobile() && !isOpen) return;
    isOpen = false;
    render();
  };

  toggle.addEventListener("click", () => {
    if (isOpen) {
      close();
      toggle.focus();
    } else {
      open();
    }
  });

  // Cerrar al elegir un enlace del menú
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      close();
      toggle.focus();
    }
  });

  // Cerrar con Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen) {
      close();
      toggle.focus();
    }
  });

  // Cerrar al hacer clic fuera del header
  document.addEventListener("click", (event) => {
    if (!isOpen) return;
    if (!event.target.closest(".site-header")) close();
  });

  // Al cambiar de viewport, re-sincronizar (escritorio = nav siempre visible)
  window.matchMedia("(max-width: 899px)").addEventListener("change", render);

  // Estado inicial
  render();
}