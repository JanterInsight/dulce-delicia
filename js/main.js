/* ==========================================================================
   main.js — Orquestación (ES module).
   1. Carga data/negocio.json (fuente única del negocio; si falla, p. ej. al
      abrir con file://, se usan los valores ya presentes en el HTML).
   2. Inicializa menú, galería, formulario y enlaces de WhatsApp.
   ========================================================================== */

import { initMenu } from "./components/menu.js";
import { initGallery } from "./components/gallery.js";
import { initForm } from "./components/form.js";
import { initWhatsApp } from "./components/whatsapp.js";

async function cargarNegocio() {
  try {
    const response = await fetch("./data/negocio.json", { cache: "no-cache" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    // Sin fetch (file://) el HTML estático mantiene la web funcional
    console.warn("No se pudo cargar data/negocio.json; se usan los valores del HTML.", error);
    return {};
  }
}

async function init() {
  const config = await cargarNegocio();

  initMenu();
  initGallery();
  initForm(config);
  initWhatsApp(config);

  // Año actual en el footer
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", init);