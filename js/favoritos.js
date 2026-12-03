

import {
    obtenerFavoritos,
    guardarFavoritos
} from "./storage.js";

let temporizadorNotificacion;


/* =========================
   CORAZÓN DE FAVORITA
========================= */

// Pinta el corazón de una tarjeta o de la ficha.
// titulo: se incluye en la etiqueta (tarjetas). Sin título, etiqueta genérica (ficha).
// marcarPulsado: añade aria-pressed (ficha).
export function pintarFavorito(boton, esFavorita, { titulo, marcarPulsado = false } = {}) {
    boton.textContent = esFavorita ? "♥" : "♡";

    boton.classList.toggle("is-favorite", esFavorita);

    if (marcarPulsado) {
        boton.setAttribute("aria-pressed", String(esFavorita));
    }

    const etiqueta = titulo
        ? (esFavorita ? `Quitar ${titulo} de favoritas` : `Añadir ${titulo} a favoritas`)
        : (esFavorita ? "Quitar de favoritas" : "Añadir a favoritas");

    boton.setAttribute("aria-label", etiqueta);
}


export function alternarFavorito(id) {
    const favoritos = obtenerFavoritos();
    const idPelicula = String(id);

    const nuevosFavoritos = favoritos.includes(idPelicula)
        ? favoritos.filter(favorito => favorito !== idPelicula)
        : [...favoritos, idPelicula];

    guardarFavoritos(nuevosFavoritos);

    window.dispatchEvent(
        new Event("framewaveFavoritasActualizadas")
    );

    const esFavorita = nuevosFavoritos.includes(idPelicula);

    // Avisar solo al añadir.
    if (esFavorita) {
        mostrarNotificacionFavoritos();
    }

    return esFavorita;
}

export function mostrarNotificacionFavoritos() {
    let notificacion = document.getElementById(
        "favoritosNotificacion"
    );

    if (!notificacion) {
        notificacion = document.createElement("div");
        notificacion.id = "favoritosNotificacion";
        notificacion.setAttribute("role", "status");
        notificacion.setAttribute("aria-live", "polite");

        document.body.append(notificacion);
    }

    notificacion.textContent = "Se ha añadido a favoritos";

    notificacion.classList.remove("is-visible");

    clearTimeout(temporizadorNotificacion);

    requestAnimationFrame(() => {
        notificacion.classList.add("is-visible");
    });

    temporizadorNotificacion = setTimeout(() => {
        notificacion.classList.remove("is-visible");
    }, 2400);
}