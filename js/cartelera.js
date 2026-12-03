import Pelicula from "../modelos/pelicula.js";
import { pedirTMDB } from "../api_services/tmdb.js";
import { peliculasFrameWave } from "./catalogo.js";
import { peliculasCargadas } from "./estado.js";
import { actualizarFavoritas } from "./seccionFavoritas.js";
import { actualizarGraficaFavoritas } from "./graficaFavoritas.js";


/* =========================
   BUSCAR EN TMDB
========================= */

export async function buscarPelicula(titulo) {
    const respuesta = await pedirTMDB(
        "/search/movie",
        { query: titulo }
    );

    return respuesta.results?.[0] ?? null;
}



/* =========================
   VER TODAS LAS PELÍCULAS
========================= */

export function iniciarVerTodas() {
    const botonVerTodas = document.querySelector("#verTodasPeliculas");
    const rejillaPeliculas = document.querySelector("#rejilla");

    let mostrarTodasLasPeliculas = false;

    botonVerTodas?.addEventListener("click", () => {
        if (!rejillaPeliculas) return;

        mostrarTodasLasPeliculas = !mostrarTodasLasPeliculas;

        rejillaPeliculas.classList.toggle(
            "ver-todas",
            mostrarTodasLasPeliculas
        );

        botonVerTodas.textContent = mostrarTodasLasPeliculas
            ? "Mostrar menos"
            : "Ver todas";

        botonVerTodas.setAttribute(
            "aria-expanded",
            String(mostrarTodasLasPeliculas)
        );
    });
}


/* =========================
   CARGAR CARTELERA
========================= */

// actualizarFiltroGenero: la función que devuelve iniciarFiltroGeneros(),
// para mantener el filtro elegido al terminar la carga.
export async function cargarCartelera({ actualizarFiltroGenero } = {}) {
    const rejilla = document.querySelector("#rejilla");

    if (!rejilla) {
        console.error('No se encuentra la rejilla "#rejilla".');
        return;
    }

    rejilla.replaceChildren();
    peliculasCargadas.length = 0;

    // Todas las peticiones salen a la vez; se pintan en orden
    // según van llegando, para conservar el goteo de tarjetas.
    const peticiones = peliculasFrameWave.map(titulo =>
        buscarPelicula(titulo).then(
            resultado => ({ resultado }),
            error => ({ error })
        )
    );

    for (const [indice, titulo] of peliculasFrameWave.entries()) {
        try {
            const { resultado, error } = await peticiones[indice];

            if (error) throw error;

            if (!resultado) {
                console.warn(`No se encontró en TMDB: ${titulo}`);
                continue;
            }

            const pelicula = Pelicula.desdeTMDB(resultado);

            // Identificador editorial independiente del idioma de TMDB.
            pelicula.tituloFrameWave = titulo;

            peliculasCargadas.push(pelicula);

            const tarjeta = pelicula.toCard();

            tarjeta.style.setProperty(
                "--i",
                String(rejilla.children.length)
            );

            rejilla.append(tarjeta);

        } catch (error) {
            console.error(
                `Error cargando "${titulo}":`,
                error
            );
        }
    }

    actualizarFavoritas();
    actualizarGraficaFavoritas();

    // Mantener el filtro de la cartelera.
    actualizarFiltroGenero?.();

    // Actualizar flechas y progreso del carrusel.
    requestAnimationFrame(() => {
        rejilla.dispatchEvent(new Event("scroll"));
    });
}
