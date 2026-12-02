/* ==========================================================================
   form.js — Validación nativa + envío del formulario de contacto.
   Destino configurable desde data/negocio.json:
   - "whatsapp": compone el mensaje y abre wa.me (destino real hoy; el correo
     del negocio está pendiente de confirmar).
   - "mailto": abre el cliente de correo con subject/body prellenados
     (listo para cuando se confirme el email — TODO(alpha)).
   Feedback siempre inline, nunca alert().
   ========================================================================== */

const PHONE_RE = /^(\+?53)?\s?\d{4}\s?\d{4}$/; // formatos cubanos: 8 dígitos
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initForm(config = {}) {
  const form = document.querySelector("#contacto-form");
  if (!form) return;

  const status = form.querySelector(".form-status");
  const destino = config.form?.destino || "whatsapp";
  const emailNegocio = config.email || "";

  const fields = {
    nombre: form.querySelector("#campo-nombre"),
    telefono: form.querySelector("#campo-telefono"),
    email: form.querySelector("#campo-email"),
    mensaje: form.querySelector("#campo-mensaje"),
  };

  const showError = (input, message) => {
    const field = input.closest(".field");
    field.dataset.invalid = "true";
    input.setAttribute("aria-invalid", "true");
    field.querySelector(".field__error").textContent = message;
  };

  const clearError = (input) => {
    const field = input.closest(".field");
    field.dataset.invalid = "false";
    input.setAttribute("aria-invalid", "false");
  };

  const validar = () => {
    let firstInvalid = null;

    for (const input of Object.values(fields)) {
      if (!input) continue;
      clearError(input);

      const value = input.value.trim();

      if (input.id === "campo-nombre" && value.length < 3) {
        showError(input, "Escribe tu nombre para saber quién escribe.");
        firstInvalid = firstInvalid || input;
      }

      if (input.id === "campo-telefono" && !PHONE_RE.test(value)) {
        showError(input, "Revisa el teléfono: 8 dígitos, con o sin +53.");
        firstInvalid = firstInvalid || input;
      }

      if (input.id === "campo-email" && value !== "" && !EMAIL_RE.test(value)) {
        showError(input, "Ese correo no parece válido (o déjalo vacío).");
        firstInvalid = firstInvalid || input;
      }

      if (input.id === "campo-mensaje" && value.length < 10) {
        showError(input, "Cuéntanos un poco más del encargo (mínimo 10 letras).");
        firstInvalid = firstInvalid || input;
      }
    }

    return firstInvalid;
  };

  // Limpieza de error mientras se corrige
  Object.values(fields).forEach((input) => {
    if (!input) return;
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") clearError(input);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const firstInvalid = validar();
    if (firstInvalid) {
      status.dataset.state = "error";
      status.textContent = "Revisa los campos marcados y vuelve a enviar.";
      firstInvalid.focus();
      return;
    }

    const texto = [
      "Hola Dulce Delicia, quiero hacer un encargo.",
      `Nombre: ${fields.nombre.value.trim()}`,
      `Teléfono: ${fields.telefono.value.trim()}`,
      fields.email && fields.email.value.trim()
        ? `Correo: ${fields.email.value.trim()}`
        : "",
      `Mensaje: ${fields.mensaje.value.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    if (destino === "mailto" && emailNegocio) {
      const href = `mailto:${emailNegocio}`
        + `?subject=${encodeURIComponent("Encargo desde la página web")}`
        + `&body=${encodeURIComponent(texto)}`;
      window.location.href = href;
      status.dataset.state = "ok";
      status.textContent = "Abriendo tu correo con el mensaje listo para enviar.";
      return;
    }

    // Destino por defecto (y real hoy): WhatsApp
    const telefono = (config.telefono || "").replace(/\D/g, "");
    const href = `https://wa.me/${telefono}?text=${encodeURIComponent(texto)}`;
    window.open(href, "_blank", "noopener");
    status.dataset.state = "ok";
    status.textContent = "Abriendo WhatsApp con tu mensaje listo. Si no se abre, escríbenos al +53 5 6138878.";
  });
}