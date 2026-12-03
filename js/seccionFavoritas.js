import { obtenerFavoritos } from "./storage.js";
import { pintarFavorito } from "./favoritos.js";
import { peliculasCargadas, SELECTOR_TARJETAS } from "./estado.js";
import { actualizarGraficaFavoritas } from "./graficaFavoritas.js";


/* =========================
   ACTUALIZAR FAVORITAS
========================= */

let mostrarTodasLasFavoritas = false;

// Texto y estado del botón «Ver todas las favoritas».
function pintarBotonFavoritas(boton) {
    boton.textContent = mostrarTodasLasFavoritas
        ? "Mostrar menos"
        : "Ver todas las favoritas";

    boton.setAttribute(
        "aria-expanded",
        String(mostrarTodasLasFavoritas)
    );
}

function ajustarFilasFavoritas() {
    const grid = document.querySelector("#favoritesGrid");
    const boton = document.querySelector("#favoritesToggle");

    if (!grid) return;

    const tarjetas = [...grid.querySelectorAll(".card")];

    tarjetas.forEach(tarjeta => {
        tarjeta.classList.remove("favorites-extra-row");
    });

    if (tarjetas.length > 0) {
        const primeraFila = tarjetas[0].offsetTop;

        tarjetas.forEach(tarjeta => {
            if (tarjeta.offsetTop > primeraFila) {
                tarjeta.classList.add("favorites-extra-row");
            }
        });
    }

    const hayMasFilas = tarjetas.some(tarjeta =>
        tarjeta.classList.contains("favorites-extra-row")
    );

    if (!hayMasFilas) {
        mostrarTodasLasFavoritas = false;
    }

    grid.classList.toggle("show-all", mostrarTodasLasFavoritas);

    if (boton) {
        boton.hidden = !hayMasFilas;
        pintarBotonFavoritas(boton);
    }
}

export function actualizarFavoritas() {
    const grid = document.querySelector("#favoritesGrid");

    if (!grid) return;

    const idsFavoritos = obtenerFavoritos().map(String);

    const favoritas = peliculasCargadas.filter(pelicula =>
        idsFavoritos.includes(String(pelicula.id))
    );

    grid.replaceChildren();

    favoritas.forEach(pelicula => {
        grid.append(pelicula.toCard());
    });

    requestAnimationFrame(ajustarFilasFavoritas);

    document.querySelectorAll(SELECTOR_TARJETAS).forEach(card => {
        const pelicula = peliculasCargadas.find(
            p => String(p.id) === card.dataset.id
        );

        const boton = card.querySelector(".favorite-button");

        if (pelicula && boton) {
            pintarFavorito(
                boton,
                idsFavoritos.includes(String(pelicula.id)),
                { titulo: pelicula.titulo }
            );
        }
    });
}

/* =========================
   DESPLEGAR FAVORITAS
========================= */

export function iniciarSeccionFavoritas() {
    const botonFavoritas = document.querySelector("#favoritesToggle");

    botonFavoritas?.addEventListener("click", () => {
        const grid = document.querySelector("#favoritesGrid");

        if (!grid) return;

        mostrarTodasLasFavoritas = !mostrarTodasLasFavoritas;

        grid.classList.toggle("show-all", mostrarTodasLasFavoritas);

        pintarBotonFavoritas(botonFavoritas);
    });

    window.addEventListener(
        "framewaveFavoritasActualizadas",
        () => {
            actualizarFavoritas();
            actualizarGraficaFavoritas();
        }
    );

    window.addEventListener("resize", () => {
        requestAnimationFrame(ajustarFilasFavoritas);
    });
}
