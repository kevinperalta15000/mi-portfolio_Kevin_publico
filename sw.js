// =========================================================
// BLOQUE 1: Nombre de la memoria caché y archivos principales
// Define qué versión de caché usar y qué archivos guardar para funcionar sin conexión.
// =========================================================
const NOMBRE_CACHE = "portfolio-kevin-v1";                         // Nombre de la copia guardada en el dispositivo.
const ARCHIVOS_INICIALES = [                                       // Lista de archivos principales que se guardan al instalar.
    "./",                                                          // Guarda la dirección raíz de la aplicación.
    "./index.html",                                                // Guarda la página principal.
    "./css/style.css",                                             // Guarda la hoja de estilos visuales.
    "./Js/script.js",                                              // Guarda el archivo de comportamiento interactivo.
    "./manifest.json",                                             // Guarda la configuración de la aplicación instalable.
    "./img/foto-perfil.JPG",                                       // Guarda la foto de perfil.
    "./img/microsoft-access.svg",                                  // Guarda el logo local de Microsoft Access.
    "./img/icons/icon-192.png",                                    // Guarda el ícono mediano de la aplicación.
    "./img/icons/icon-512.png"                                     // Guarda el ícono grande de la aplicación.
];                                                                 // Cierra la lista de archivos iniciales.

// =========================================================
// BLOQUE 2: Instalación del trabajador de servicio
// Guarda los archivos principales en la memoria del dispositivo al instalar.
// =========================================================
self.addEventListener("install", (evento) => {                     // Se ejecuta cuando se instala esta versión.
    evento.waitUntil(                                              // Espera a terminar de guardar los archivos antes de finalizar.
        caches.open(NOMBRE_CACHE).then((cache) => {                // Abre el espacio de memoria caché con el nombre elegido.
            return cache.addAll(ARCHIVOS_INICIALES);               // Descarga y guarda todos los archivos de la lista.
        })                                                         // Cierra la apertura de la caché.
    );                                                             // Cierra la espera de instalación.
    self.skipWaiting();                                            // Activa la nueva versión sin esperar a cerrar pestañas.
});                                                                // Cierra el evento de instalación.

// =========================================================
// BLOQUE 3: Activación y limpieza de versiones viejas
// Borra copias viejas para que siempre veas la versión más nueva.
// =========================================================
self.addEventListener("activate", (evento) => {                    // Se ejecuta cuando esta versión toma el control.
    evento.waitUntil(                                              // Espera a terminar la limpieza de cachés viejas.
        caches.keys().then((nombres) => {                          // Obtiene la lista de todas las cachés guardadas.
            return Promise.all(                                    // Espera a que se borren todas las que sobren.
                nombres                                            // Recorre cada nombre de caché existente.
                    .filter((nombre) => nombre !== NOMBRE_CACHE)   // Deja solo las que no coinciden con la versión actual.
                    .map((nombre) => caches.delete(nombre))        // Elimina cada caché vieja encontrada.
            );                                                     // Cierra la espera de borrado.
        })                                                         // Cierra la lectura de nombres.
    );                                                             // Cierra la espera de activación.
    self.clients.claim();                                          // Toma el control inmediato de todas las pestañas abiertas.
});                                                                // Cierra el evento de activación.

// =========================================================
// BLOQUE 4: Respuesta a pedidos de la página (con y sin internet)
// Busca primero la versión actualizada en red y usa la copia guardada si no hay conexión.
// =========================================================
self.addEventListener("fetch", (evento) => {                       // Se ejecuta cada vez que la página pide un archivo.
    if (evento.request.method !== "GET") {                         // Comprueba si el pedido es solo de lectura.
        return;                                                    // Si no es lectura (por ejemplo un formulario), lo deja pasar normal.
    }                                                              // Cierra la comprobación del método.

    evento.respondWith(                                            // Define cómo responder al archivo pedido.
        fetch(evento.request)                                      // Intenta traer el archivo actualizado desde internet o el servidor.
            .then((respuesta) => {                                 // Si logra descargarlo correctamente, entra aquí.
                if (respuesta && respuesta.status === 200 && respuesta.type === "basic") { // Comprueba que sea un archivo propio válido.
                    const copia = respuesta.clone();               // Hace una copia porque una respuesta solo se lee una vez.
                    caches.open(NOMBRE_CACHE).then((cache) => {    // Abre la memoria caché actual.
                        cache.put(evento.request, copia);          // Actualiza la copia guardada con la versión nueva.
                    });                                            // Cierra la actualización de la caché.
                }                                                  // Cierra la comprobación de respuesta válida.
                return respuesta;                                  // Devuelve la respuesta actualizada a la página.
            })                                                     // Cierra el caso con conexión.
            .catch(() => caches.match(evento.request))             // Si no hay internet, devuelve la copia guardada en caché.
    );                                                             // Cierra la respuesta al pedido.
});                                                                // Cierra el evento de pedidos.
