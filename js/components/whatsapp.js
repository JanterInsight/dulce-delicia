/* ==========================================================================
   whatsapp.js — Construcción centralizada de enlaces wa.me.
   Todos los enlaces con [data-wa] reciben el número y (si aplica) el mensaje
   prellenado. También compacta el botón flotante cerca del footer.
   ========================================================================== */

export function initWhatsApp(config = {}) {
  const telefono = (config.telefono || "").replace(/\D/g, "");
  if (!telefono) return;

  const mensajeDefault =
    config.mensajeWhatsapp || "Hola Dulce Delicia, me interesa hacer un encargo.";

  // Enlaces con mensaje propio
  document.querySelectorAll("[data-wa]").forEach((link) => {
    const texto = link.dataset.wa || mensajeDefault;
    link.href = `https://wa.me/${telefono}?text=${encodeURIComponent(texto)}`;
    if (!link.getAttribute("rel")) link.setAttribute("rel", "noopener");
  });

  // Números visibles en texto (p. ej. "+53 5 6138878")
  const display = config.telefonoDisplay || config.telefono;
  document.querySelectorAll("[data-wa-display]").forEach((node) => {
    node.textContent = display;
  });

  // Compactar el botón flotante al llegar al footer (evita interferencia)
  const floater = document.querySelector(".whatsapp-float");
  const footer = document.querySelector(".site-footer");
  if (floater && footer && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      ([entry]) => floater.classList.toggle("is-compact", entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(footer);
  }
}