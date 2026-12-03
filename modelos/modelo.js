
import {
    obtenerFavoritos
} from "../js/storage.js";

import {
    alternarFavorito,
    mostrarNotificacionFavoritos,
    pintarFavorito
} from "../js/favoritos.js";

import { urlImagenTMDB } from "../api_services/tmdb.js";


export default class Pelicula {
    constructor({
        id,
        titulo,
        anio,
        nota,
        poster,
        generos = [],
        generoIds = []
    }) {
        this.id = id;
        this.titulo = titulo;
        this.anio = anio;
        this.nota = nota;
        this.poster = poster;
        this.generos = generos;
        this.generoIds = generoIds;
    }

    // URL del póster para las tarjetas.
    get posterUrl() {
        if (!this.poster) return null;

        return urlImagenTMDB(this.poster, "w342");
    }

    // Convierte los datos de TMDB en una instancia de Pelicula.
    static desdeTMDB({
        id,
        title,
        release_date,
        vote_average,
        poster_path = null,
        genre_ids = [],
        genres = []
    }) {
        // Los resultados de búsqueda contienen genre_ids.
        // Los detalles de una película pueden contener genres.
        const generoIds = genre_ids.length
            ? genre_ids
            : genres.map(genero => genero.id);

        return new Pelicula({
            id,
            titulo: title,
            anio: release_date
                ? release_date.slice(0, 4)
                : "----",
            nota: vote_average,
            poster: poster_path,
            generos: genres.map(genero => genero.name),
            generoIds
        });
    }

    // Crea la tarjeta de la película.
    toCard() {
        const card = document.createElement("article");

        card.className = "card";
        card.dataset.id = this.id;

        // Identificadores necesarios para filtrar por género.
        card.dataset.genreIds = this.generoIds.join(",");

        // Póster.
        const img = document.createElement("img");

        img.alt = `Póster de ${this.titulo}`;
        img.loading = "lazy";

        if (this.posterUrl) {
            img.src = this.posterUrl;

            // Si no se encuentra el póster, se conserva la tarjeta.
            img.addEventListener(
                "error",
                () => {
                    img.remove();
                    card.classList.add("sin-poster");
                },
                { once: true }
            );

            card.append(img);
        } else {
            card.classList.add("sin-poster");
        }

        // Título.
        // El título es el botón que abre la ficha (teclado y lector).
        // Con ratón se puede pulsar en cualquier parte de la tarjeta.
        const titulo = document.createElement("h3");
        const abrir = document.createElement("button");

        abrir.type = "button";
        abrir.className = "card-open";
        abrir.textContent = this.titulo;
        abrir.setAttribute(
            "aria-label",
            `Ver detalles de ${this.titulo}, ${this.anio}`
        );

        titulo.append(abrir);

        // Botón de favoritos.
        const favorito = document.createElement("button");

        favorito.className = "favorite-button";
        favorito.type = "button";

        pintarFavorito(
            favorito,
            obtenerFavoritos().includes(String(this.id)),
            { titulo: this.titulo }
        );

        favorito.addEventListener("click", event => {
            event.stopPropagation();

            const esFavorita = alternarFavorito(this.id);

            pintarFavorito(favorito, esFavorita, { titulo: this.titulo });

            if (esFavorita) {
                mostrarNotificacionFavoritos();
            }
        });

        const fila = document.createElement("div");
        fila.className = "card-title-row";
        fila.append(titulo, favorito);

        // Año y valoración.
        const info = document.createElement("p");
        const nota = Number(this.nota);

        info.textContent = `${this.anio} · ${
            Number.isFinite(nota)
                ? nota.toFixed(1)
                : "—"
        }`;

        card.append(fila, info);

        return card;
    }
}