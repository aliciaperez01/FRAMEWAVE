import { GENEROS_TMDB } from "./catalogo.js";


/* =========================
   FILTRAR POR GÉNERO TMDB
========================= */

export function iniciarFiltroGeneros() {
    const dropdown = document.querySelector("#genreFilterDropdown");
    const toggle = document.querySelector("#genreFilterToggle");
    const contenedor = document.querySelector("#genreFilters");
    const etiqueta = document.querySelector("#genreFilterLabel");
    const rejilla = document.querySelector("#rejilla");

    if (!dropdown || !toggle || !contenedor || !rejilla) {
        console.warn(
            "No se ha encontrado el HTML del filtro de géneros."
        );
        return;
    }

    const botones = [...contenedor.querySelectorAll(".genre-filter")];

    let generoSeleccionado = "all";

    
    function cerrarDesplegable() {
        contenedor.hidden = true;
        dropdown.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
    }


    function actualizarFiltro() {
        const idGenero = GENEROS_TMDB[generoSeleccionado];

        rejilla.querySelectorAll(".card").forEach(card => {
            const ids = (card.dataset.genreIds || "")
                .split(",")
                .filter(Boolean)
                .map(Number);

            const coincide =
                generoSeleccionado === "all" ||
                (
                    idGenero !== undefined &&
                    ids.includes(idGenero)
                );

            card.hidden = !coincide;
        });

        rejilla.scrollLeft = 0;

        requestAnimationFrame(() => {
            rejilla.dispatchEvent(new Event("scroll"));
        });
    }

    
        toggle.addEventListener("click", () => {
            const abrir = contenedor.hidden;

            contenedor.hidden = !abrir;
            dropdown.classList.toggle("is-open", abrir);
            toggle.setAttribute("aria-expanded", String(abrir));
        });



    botones.forEach(boton => {
        boton.addEventListener("click", () => {
            generoSeleccionado = boton.dataset.genre || "all";

            botones.forEach(otroBoton => {
                const activo = otroBoton === boton;

                otroBoton.classList.toggle("is-active", activo);
                otroBoton.setAttribute(
                    "aria-pressed",
                    String(activo)
                );
            });

            if (etiqueta) {
                etiqueta.textContent =
                    generoSeleccionado === "all"
                        ? "Filtrar por género"
                        : boton.textContent.trim();
            }

            actualizarFiltro();
            cerrarDesplegable();
        });
    });

    document.addEventListener("click", event => {
        if (!dropdown.contains(event.target)) {
            cerrarDesplegable();
        }
    });

    document.addEventListener("keydown", event => {
        // Solo si el desplegable está abierto: así Escape en la ficha
        // no se lleva el foco al filtro.
        if (event.key === "Escape" && !contenedor.hidden) {
            cerrarDesplegable();
            toggle.focus();
        }
    });

    return actualizarFiltro;
}


