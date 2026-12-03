

/* =========================
   INICIALIZAR INTERFAZ
========================= */

import {
    guardarBusqueda,
    guardarTema,
    obtenerHistorialBusquedas
} from "./storage.js";
import {
    SELECTOR_TARJETAS,
    peliculasCargadas,
    movimientoReducido
} from "./estado.js";

export function iniciarInterfaz({
    peliculasFrameWave,
    buscarPelicula,
    abrirFicha
}) {

    /* =========================
       TEMA
    ========================= */

    const themeButton =
        document.getElementById("themeButton");

    const themeIcon =
        document.querySelector(".theme-icon");

    function pintarIconoTema(claro) {
        if (themeIcon) {
            themeIcon.textContent = claro ? "☀" : "◐";
        }
    }

    // El tema guardado ya se aplicó en index.html; aquí solo el icono.
    pintarIconoTema(
        document.documentElement.classList.contains("light-mode")
    );

    themeButton?.addEventListener("click", () => {
        const claro =
            document.documentElement.classList.toggle("light-mode");

        pintarIconoTema(claro);
        guardarTema(claro ? "claro" : "oscuro");
    });



    /* =========================
       MENÚ
    ========================= */

    const menuButton =
        document.getElementById("menuButton");

    const menuList =
        document.getElementById("menuList");

    function cambiarMenu(abierto) {
        menuList?.classList.toggle("is-open", abierto);
        menuButton?.classList.toggle("is-open", abierto);
        menuButton?.setAttribute("aria-expanded", String(abierto));
    }

    menuButton?.addEventListener("click", () => {
        if (!menuList) return;

        cambiarMenu(!menuList.classList.contains("is-open"));
    });


    /* =========================
       BÚSQUEDA
    ========================= */

    const desktopSearchButton =
        document.getElementById("desktopSearchButton");

    const searchForm =
        document.getElementById("searchForm");

    const searchInput =
        document.getElementById("searchInput");

    const searchStatus =
        document.getElementById("searchStatus");

    // El placeholder no se lee: se anuncia aparte.
    function anunciarBusqueda(texto) {
        if (!searchStatus) return;

        searchStatus.textContent = "";

        requestAnimationFrame(() => {
            searchStatus.textContent = texto;
        });
    }

    const searchHistory =
        document.getElementById("searchHistory");

    // Las últimas búsquedas aparecen como sugerencias del buscador.
    function pintarHistorial(historial = obtenerHistorialBusquedas()) {
        searchHistory?.replaceChildren(
            ...historial.map(titulo => new Option(titulo))
        );
    }

    pintarHistorial();

    function cerrarBusqueda() {
        searchForm?.classList.remove("is-open");
        searchInput?.blur();
    }

    if (searchInput && searchForm) {

        const placeholderOriginal =
            searchInput.placeholder;

        function normalizarTitulo(titulo) {
            return titulo
                .trim()
                .toLocaleLowerCase("es")
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/\s+/g, " ");
        }

        function noEncontrada() {
            searchInput.value = "";
            searchInput.placeholder = "No está :(";
            anunciarBusqueda("No está");
        }

        searchInput.addEventListener("input", () => {
            searchInput.placeholder = placeholderOriginal;
        });

        function alternarBusqueda() {
            if (searchForm.classList.toggle("is-open")) {
                searchInput.focus();
            }
        }

        desktopSearchButton?.addEventListener(
            "click",
            alternarBusqueda
        );

        searchForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const texto = normalizarTitulo(searchInput.value);

            if (!texto) return;

            const peliculaEncontrada =
                peliculasFrameWave.find(
                    titulo => normalizarTitulo(titulo) === texto
                );

            if (!peliculaEncontrada) {
                noEncontrada();
                return;
            }

            try {
                // Si la cartelera ya la cargó, no se vuelve a pedir a TMDB.
                const pelicula =
                    peliculasCargadas.find(
                        cargada => cargada.tituloFrameWave === peliculaEncontrada
                    ) ?? await buscarPelicula(peliculaEncontrada);

                if (!pelicula) {
                    noEncontrada();
                    return;
                }

                pintarHistorial(guardarBusqueda(peliculaEncontrada));
                searchInput.value = "";
                cerrarBusqueda();

                await abrirFicha(pelicula.id);

            } catch (error) {
                console.error(
                    "Error al buscar la película:",
                    error
                );
            }
        });
    }

    /* =========================
       ABRIR FICHA DESDE TARJETAS
    ========================= */

    document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;

        const card = event.target.closest(SELECTOR_TARJETAS);

        if (!card) return;

        // Evita abrir la ficha al pulsar el corazón de favoritos.
        if (event.target.closest("button:not(.card-open)")) return;

        cerrarBusqueda();

        const id = card.dataset.id;

        if (id) {
            abrirFicha(id);
        }
    });


    /* =========================
       CARRUSEL DE PELÍCULAS
    ========================= */

    const moviesGrid =
        document.getElementById("rejilla");

    const moviesPrev =
        document.getElementById("moviesPrev");

    const moviesNext =
        document.getElementById("moviesNext");

    const moviesProgress =
        document.getElementById("moviesProgress");

    if (moviesGrid && moviesPrev && moviesNext) {

        /* Actualizar estado y progreso */

        function actualizarCarrusel() {
            const maxScroll =
                moviesGrid.scrollWidth - moviesGrid.clientWidth;

            const posicion =
                moviesGrid.scrollLeft;

            moviesPrev.disabled = posicion <= 2;

            moviesNext.disabled =
                posicion >= maxScroll - 2;

            if (moviesProgress) {
                const progreso = maxScroll > 0
                    ? (posicion / maxScroll) * 100
                    : 100;

                moviesProgress.style.width =
                    `${progreso}%`;
            }
        }


        /* Mover carrusel */

        
    function moverCarrusel(direccion) {
        const tarjeta = moviesGrid.querySelector(".card");

        if (!tarjeta) return;

        const estilos = getComputedStyle(moviesGrid);
        const espacio = parseFloat(estilos.columnGap) || 0;

        const distanciaTarjeta =
            tarjeta.getBoundingClientRect().width + espacio;

        // Avanzar cuatro tarjetas en cada pulsación.
        const numeroTarjetas = 4;
        const distancia = distanciaTarjeta * numeroTarjetas;

        // El navegador ya limita el desplazamiento a los extremos.
        moviesGrid.scrollBy({
            left: distancia * direccion,
            behavior: movimientoReducido() ? "instant" : "smooth"
        });
    }


        /* Eventos de las flechas */

        moviesPrev.addEventListener("click", () => {
            moverCarrusel(-1);
        });

        moviesNext.addEventListener("click", () => {
            moverCarrusel(1);
        });


        /* Actualizaciones del carrusel */

        moviesGrid.addEventListener(
            "scroll",
            actualizarCarrusel,
            { passive: true }
        );

        window.addEventListener(
            "resize",
            actualizarCarrusel
        );


        /* Observar cambios en las tarjetas */

        const observer = new MutationObserver(() => {
            requestAnimationFrame(actualizarCarrusel);
        });

        observer.observe(moviesGrid, {
            childList: true
        });

        actualizarCarrusel();
    }


    /* =========================
       CERRAR MENÚ AL NAVEGAR
    ========================= */

    menuList?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => cambiarMenu(false));
    });

}