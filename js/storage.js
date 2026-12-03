

/* =========================
   ALMACENAMIENTO LOCAL
========================= */

const CLAVE_FAVORITOS = "framewaveFavoritas";
const CLAVE_HISTORIAL = "framewaveHistorial";
const LIMITE_HISTORIAL = 10;
const CLAVE_TEMA = "framewaveTema";


/* =========================
   FAVORITOS
========================= */

// Lee una lista guardada; si está dañada, devuelve una vacía.
function leerLista(clave, nombre) {
    try {
        return JSON.parse(localStorage.getItem(clave) ?? "[]");
    } catch (error) {
        console.error(`Error al leer ${nombre}:`, error);
        return [];
    }
}

export function obtenerFavoritos() {
    return leerLista(CLAVE_FAVORITOS, "los favoritos");
}

export function guardarFavoritos(favoritos) {
    localStorage.setItem(
        CLAVE_FAVORITOS,
        JSON.stringify(favoritos)
    );
}


/* =========================
   HISTORIAL DE BÚSQUEDAS
========================= */

export function obtenerHistorialBusquedas() {
    return leerLista(CLAVE_HISTORIAL, "el historial");
}

export function guardarBusqueda(titulo) {
    const nombre = titulo.trim();

    if (!nombre) return obtenerHistorialBusquedas();

    const historial = obtenerHistorialBusquedas();

    const historialActualizado = [
        nombre,
        ...historial.filter(
            pelicula =>
                pelicula.toLowerCase() !== nombre.toLowerCase()
        )
    ].slice(0, LIMITE_HISTORIAL);

    localStorage.setItem(
        CLAVE_HISTORIAL,
        JSON.stringify(historialActualizado)
    );

    return historialActualizado;
}

/* =========================
   TEMA
========================= */

export function guardarTema(tema) {
    try {
        localStorage.setItem(CLAVE_TEMA, tema);
    } catch (error) {
        console.error("Error al guardar el tema:", error);
    }
}
