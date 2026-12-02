/* ==========================================================================
   gallery.js — Lightbox vanilla para la galería de trabajos.
   - Abre con click/Enter, cierra con Esc o clic fuera, navega con flechas.
   - Foco atrapado dentro del modal y devuelto al disparador al cerrar.
   ========================================================================== */

export function initGallery() {
  const triggers = Array.from(document.querySelectorAll(".galeria__item"));
  const lightbox = document.querySelector("#lightbox");
  if (!triggers.length || !lightbox) return;

  const img = lightbox.querySelector(".lightbox__img");
  const caption = lightbox.querySelector(".lightbox__caption");
  const btnClose = lightbox.querySelector(".lightbox__close");
  const btnPrev = lightbox.querySelector(".lightbox__prev");
  const btnNext = lightbox.querySelector(".lightbox__next");

  let currentIndex = 0;
  let lastFocused = null;

  const items = triggers.map((trigger) => ({
    src: trigger.dataset.src,
    alt: trigger.querySelector("img").alt,
    caption: trigger.dataset.caption || "",
  }));

  const render = (index) => {
    currentIndex = (index + items.length) % items.length;
    img.src = items[currentIndex].src;
    img.alt = items[currentIndex].alt;
    caption.textContent = items[currentIndex].caption;
  };

  const open = (index) => {
    lastFocused = document.activeElement;
    render(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    btnClose.focus();
  };

  const close = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  };

  // Atajo de foco: solo Tab cicla dentro del lightbox
  lightbox.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusables = [btnClose, btnPrev, btnNext];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  triggers.forEach((trigger, index) => {
    trigger.addEventListener("click", () => open(index));
  });

  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", () => render(currentIndex - 1));
  btnNext.addEventListener("click", () => render(currentIndex + 1));

  // Cerrar con clic en el fondo (no en la imagen ni en botones)
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });

  // Teclado: Esc cierra, flechas navegan
  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") render(currentIndex - 1);
    if (event.key === "ArrowRight") render(currentIndex + 1);
  });
}