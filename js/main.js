/* =========================
   FRAMEWAVE · ARRANQUE
   Único punto de entrada. El orden importa:
   los listeners se registran en el mismo orden de siempre.
========================= */

import { peliculasFrameWave } from "./catalogo.js";
import { buscarPelicula, cargarCartelera, iniciarVerTodas } from "./cartelera.js";
import { abrirFicha, iniciarFicha } from "./ficha.js";
import { iniciarMapa } from "./mapa.js";
import { iniciarSeccionFavoritas } from "./seccionFavoritas.js";
import { cargarGenerosParaGrafica, actualizarGraficaFavoritas } from "./graficaFavoritas.js";
import { iniciarFiltroGeneros } from "./filtroGeneros.js";
import { iniciarVentanaGeneros } from "./ventanaGeneros.js";
import { iniciarInterfaz } from "./interfaz.js";
import { iniciarAnimaciones } from "./animaciones.js";


// Ficha de película (mapa, tráiler y cierre)
iniciarMapa();
iniciarFicha();

// Controles de las secciones
iniciarSeccionFavoritas();
iniciarVerTodas();

const actualizarFiltroGenero = iniciarFiltroGeneros();

// Cabecera, búsqueda, menú y carrusel
iniciarInterfaz({
    peliculasFrameWave,
    buscarPelicula,
    abrirFicha
});

iniciarVentanaGeneros();
iniciarAnimaciones();

// Datos
cargarCartelera({ actualizarFiltroGenero });
cargarGenerosParaGrafica();
actualizarGraficaFavoritas();
