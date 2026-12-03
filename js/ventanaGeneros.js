import { peliculasCargadas } from "./estado.js";
import { CLASIFICACION_EDITORIAL } from "./catalogo.js";
import { abrirFicha } from "./ficha.js";


/* =========================
   GÉNEROS · VENTANA EDITORIAL
========================= */

export function iniciarVentanaGeneros() {
    const esfera = document.querySelector(".genres-list");

    if (!esfera) return;


    /* Crear la ventana una sola vez */

    let ventana = document.querySelector("#genreWindow");

    if (!ventana) {
        ventana = document.createElement("div");
        ventana.id = "genreWindow";
        ventana.className = "genre-window";
        ventana.hidden = true;

        ventana.innerHTML = `
            <section
                class="genre-window-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="genreWindowTitle"
                aria-describedby="genreWindowDescription"
                tabindex="-1"
            >
                <button
                    class="genre-window-close"
                    type="button"
                    aria-label="Cerrar ventana de género"
                >×</button>

                <div class="genre-window-heading">
                    <span class="genre-window-kicker">
                        EXPLORAR EL UNIVERSO
                    </span>

                    <h2 id="genreWindowTitle"></h2>

                    <p id="genreWindowDescription"></p>
                </div>

                <div
                    id="genreWindowPosters"
                    class="genre-window-posters"
                    aria-label="Películas de este género"
                ></div>
            </section>
        `;

        document.body.append(ventana);
    }

    const panel = ventana.querySelector(".genre-window-panel");
    const titulo = ventana.querySelector("#genreWindowTitle");
    const descripcion = ventana.querySelector(
        "#genreWindowDescription"
    );
    const carteles = ventana.querySelector("#genreWindowPosters");
    const botonCerrar = ventana.querySelector(".genre-window-close");

    let enlaceActivo = null;

    function cerrarVentana(devolverFoco = true) {
        ventana.hidden = true;
        document.body.classList.remove("genre-window-open");

        if (enlaceActivo) {
            enlaceActivo.classList.remove("is-selected");
            enlaceActivo.setAttribute("aria-pressed", "false");
        }

        const ultimoEnlace = enlaceActivo;
        enlaceActivo = null;

        if (devolverFoco && ultimoEnlace) {
            ultimoEnlace.focus();
        }
    }

    function mostrarGenero(genero, enlace) {
        const contenido = CLASIFICACION_EDITORIAL[genero];

        if (!contenido) return;

        const peliculas = contenido.peliculas
            .map(nombre =>
                peliculasCargadas.find(
                    pelicula =>
                        pelicula.tituloFrameWave === nombre
                )
            )
            .filter(Boolean);

        if (peliculas.length === 0) return;

        if (enlaceActivo) {
            enlaceActivo.classList.remove("is-selected");
            enlaceActivo.setAttribute("aria-pressed", "false");
        }

        enlaceActivo = enlace;
        enlaceActivo.classList.add("is-selected");
        enlaceActivo.setAttribute("aria-pressed", "true");

        titulo.textContent = genero;
        descripcion.textContent = contenido.descripcion;
        carteles.replaceChildren();

        peliculas.forEach((pelicula, indice) => {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "genre-window-poster";
            boton.dataset.id = String(pelicula.id);
            boton.style.setProperty("--poster-index", indice);
            boton.setAttribute(
                "aria-label",
                `Abrir ficha de ${pelicula.titulo}`
            );

            const imagen = document.createElement("img");
            imagen.src = pelicula.posterUrl;
            imagen.alt = pelicula.titulo;
            imagen.loading = "lazy";

            const nombre = document.createElement("span");
            nombre.className = "genre-window-poster-title";
            nombre.textContent = pelicula.titulo;

            boton.append(imagen, nombre);

            boton.addEventListener("click", () => {
                const id = pelicula.id;

                cerrarVentana(false);
                abrirFicha(id);
            });

            carteles.append(boton);
        });

        ventana.hidden = false;
        document.body.classList.add("genre-window-open");

        requestAnimationFrame(() => {
            panel.focus({ preventScroll: true });
        });
    }

    /* Seleccionar un género */

    esfera.querySelectorAll("a[data-genre]").forEach(enlace => {
        enlace.setAttribute("aria-pressed", "false");

        enlace.addEventListener("click", event => {
            event.preventDefault();

            const genero = enlace.dataset.genre;

            if (enlaceActivo === enlace && !ventana.hidden) {
                cerrarVentana();
                return;
            }

            mostrarGenero(genero, enlace);
        });
    });

    /* Cerrar con el botón */

    botonCerrar.addEventListener("click", () => {
        cerrarVentana();
    });

    /* Cerrar al pulsar fuera del panel */

    ventana.addEventListener("click", event => {
        if (event.target === ventana) {
            cerrarVentana();
        }
    });

    /* Cerrar con Escape */

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !ventana.hidden) {
            cerrarVentana();
        }
    });
}
