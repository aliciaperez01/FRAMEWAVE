/* =========================
   ESTADO COMPARTIDO
========================= */

// Películas de la cartelera ya cargadas desde TMDB, en el orden del catálogo.
export const peliculasCargadas = [];

// Tarjetas de película que abren la ficha y llevan corazón de favorita.
export const SELECTOR_TARJETAS = "#rejilla .card, #favoritesGrid .card";

// Preferencia del sistema de reducir animaciones (se consulta en cada uso).
export function movimientoReducido() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
