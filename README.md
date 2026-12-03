# FrameWave

**FrameWave** es una web dedicada al cine de culto, alternativo y a las películas con universos visuales y narrativos singulares. Permite explorar una selección cinematográfica, consultar información de películas, descubrir géneros y guardar favoritas.

## Características

* Catálogo de 40 películas seleccionadas.
* Consulta de información cinematográfica mediante la API de The Movie Database (TMDB).
* Fichas de películas con sinopsis, puntuación, duración y director, cuando estos datos están disponibles.
* Galería de fotogramas y acceso a tráileres cuando existen.
* Mapa de los países de producción de cada película.
* Gráfica con los géneros de tus películas favoritas.
* Sistema de películas favoritas mediante `localStorage`.
* Filtros por género.
* Buscador de películas.
* Interfaz adaptable a dispositivos móviles y escritorio.
* Modo claro y modo oscuro.
* Accesible con teclado y lector de pantalla: la ficha se comporta como un diálogo y el foco vuelve a la tarjeta al cerrarla.

## Tecnologías utilizadas

* HTML5.
* CSS3.
* JavaScript moderno (ES6+).
* Módulos JavaScript.
* Programación orientada a objetos.
* API REST de TMDB.
* `fetch` y funciones asíncronas con `async/await`.
* `localStorage`.
* [Leaflet](https://leafletjs.com/) 1.9.4 para el mapa.
* [Chart.js](https://www.chartjs.org/) 4.6.2 para la gráfica.
* Git, GitHub Actions y GitHub Pages.

## Estructura del proyecto

* `index.html`: estructura principal de la web.
* `style/`: hojas de estilos organizadas por secciones.
* `js/`: lógica de la interfaz, catálogo, favoritos, fichas y animaciones.
* `modelos/`: clases y modelos de las películas.
* `api_services/`: comunicación con la API de TMDB.
* `fonts/`: tipografías del proyecto.

## Requisitos

Para ejecutar el proyecto localmente necesitas un navegador moderno y un servidor local que permita cargar los módulos JavaScript.

## Ejecución local

1. Clona el repositorio.
2. Abre la carpeta del proyecto en Visual Studio Code.
3. Ejecuta `index.html` mediante una extensión de servidor local, como Live Server.
4. Crea el archivo `api_services/api.js` con tu clave de TMDB:

   ```js
   export const API_KEY = "tu clave";
   ```

   Este archivo no se sube al repositorio (está en `.gitignore`).

## API de películas

FrameWave utiliza [The Movie Database (TMDB)](https://www.themoviedb.org/) para recuperar información cinematográfica.

El uso de su API está sujeto a sus condiciones y atribución correspondientes.

## Publicación

Publicado en [aliciaperez01.github.io/FRAMEWAVE](https://aliciaperez01.github.io/FRAMEWAVE/).

Cada cambio que entra en `main` se publica con GitHub Actions (`.github/workflows/pages.yml`), que crea `api_services/api.js` a partir del secreto `TMDB_API_KEY` del repositorio.

## Autoría

Proyecto académico desarrollado como práctica de diseño web y programación con JavaScript.
