
import { urlImagenTMDB } from "../api_services/tmdb.js";


/* =========================
   GALERÍA DE FOTOGRAMAS
========================= */

export function mostrarGaleriaFotogramas(fotogramas, detalle) {
    const movieDetailPoster =
        document.getElementById("movieDetailPoster");

    const galleryPrev =
        document.getElementById("galleryPrev");

    const galleryNext =
        document.getElementById("galleryNext");

    const galleryCounter =
        document.getElementById("galleryCounter");

    if (
        !movieDetailPoster ||
        !galleryPrev ||
        !galleryNext ||
        !galleryCounter
    ) {
        console.error(
            "No se encuentran todos los elementos de la galería de fotogramas."
        );
        return;
    }

    const imagenes = Array.isArray(fotogramas)
        ? fotogramas.filter(imagen => imagen?.file_path)
        : [];

    // En escritorio, priorizar el fotograma horizontal
    // con mayor resolución para la cabecera de la ficha.
    const escritorio = window.matchMedia(
        "(min-width: 1024px)"
    ).matches;

    let galeria = imagenes;

    if (escritorio) {
        let primera = null;
        let mayorArea = 0;

        imagenes.forEach(imagen => {
            const ancho = Number(imagen.width ?? 0);
            const alto = Number(imagen.height ?? 0);

            if (ancho <= 0 || alto <= 0 || ancho / alto < 1.5) return;

            if (ancho * alto > mayorArea) {
                primera = imagen;
                mayorArea = ancho * alto;
            }
        });

        if (primera) {
            galeria = [
                primera,
                ...imagenes.filter(
                    imagen => imagen.file_path !== primera.file_path
                )
            ];
        }
    }

    // Si no hay fotogramas, recurrir al fondo de TMDB.
    if (!galeria.length && detalle?.backdrop_path) {
        galeria = [{
            file_path: detalle.backdrop_path
        }];
    }

    let indiceFotograma = 0;

    function mostrarFotograma() {
        if (!galeria.length) {
            movieDetailPoster.removeAttribute("src");
            movieDetailPoster.alt = "";

            galleryPrev.hidden = true;
            galleryNext.hidden = true;
            galleryCounter.hidden = true;

            return;
        }

        const fotograma = galeria[indiceFotograma];

        // Resolución adecuada para el marco de la ficha.
        const resolucion = escritorio ? "w1280" : "original";

        movieDetailPoster.src =
            urlImagenTMDB(fotograma.file_path, resolucion);

        movieDetailPoster.alt =
            `Fotograma ${indiceFotograma + 1} de ${
                detalle?.title || detalle?.name || "la película"
            }`;

        galleryCounter.textContent =
            `${indiceFotograma + 1} / ${galeria.length}`;

        const mostrarFlechas = galeria.length > 1;

        galleryPrev.hidden = !mostrarFlechas;
        galleryNext.hidden = !mostrarFlechas;
        galleryCounter.hidden = !mostrarFlechas;
    }

    function moverFotograma(paso) {
        indiceFotograma =
            (indiceFotograma + paso + galeria.length) % galeria.length;

        mostrarFotograma();
    }

    galleryPrev.onclick = () => moverFotograma(-1);
    galleryNext.onclick = () => moverFotograma(1);

    mostrarFotograma();
}
