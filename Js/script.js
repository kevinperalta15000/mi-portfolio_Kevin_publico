// =========================================================
// BLOQUE 1: Elementos de la página y nombre del dato guardado
// Busca los botones y listas del documento y define el nombre para guardar el tema.
// =========================================================
const menuBtn = document.querySelector("#menu-btn");               // Busca el botón del menú para celulares.
const navMenu = document.querySelector(".nav-links");              // Busca la lista de enlaces de navegación.
const themeToggle = document.querySelector("#theme-toggle");       // Busca el botón para cambiar entre modo claro y oscuro.
const enlacesProyectos = document.querySelectorAll(".project-image a"); // Busca todos los enlaces de las fotos de proyectos.
const cierresVisor = document.querySelectorAll(".lightbox-close"); // Busca todas las pantallas ampliadas que cierran al tocarlas.
const THEME_STORAGE_KEY = "portfolio-tema";                        // Guarda el nombre con el que se almacena el tema en el dispositivo.

// =========================================================
// BLOQUE 2: Guardar y leer el tema en la memoria del dispositivo
// Permite recordar si dejaste la aplicación en modo claro u oscuro al cerrarla.
// =========================================================
function obtenerTemaGuardado() {                                   // Crea una función para leer el tema guardado.
    try {                                                          // Intenta leer la memoria de forma segura.
        return localStorage.getItem(THEME_STORAGE_KEY);            // Devuelve el tema guardado o vacío si nunca se guardó.
    } catch (error) {                                              // Si la memoria está bloqueada, entra aquí sin romper la página.
        return null;                                               // Devuelve vacío porque no se pudo leer.
    }                                                              // Cierra el manejo de error.
}                                                                  // Cierra la función de lectura.

function guardarTema(tema) {                                       // Crea una función para guardar el tema elegido.
    try {                                                          // Intenta guardar el dato de forma segura.
        localStorage.setItem(THEME_STORAGE_KEY, tema);             // Guarda el tema en la memoria permanente del dispositivo.
    } catch (error) {                                              // Si la memoria está bloqueada, evita que la página se detenga.
        // No hace nada para que la página siga funcionando con normalidad.
    }                                                              // Cierra el manejo de error.
}                                                                  // Cierra la función de guardado.

// =========================================================
// BLOQUE 3: Cambiar colores en pantalla y actualizar el botón
// Activa o desactiva el modo claro y cambia los textos del botón.
// =========================================================
function aplicarTema(tema) {                                       // Crea una función que aplica el tema elegido.
    const modoClaroActivo = tema === "light";                      // Comprueba si el tema elegido es el modo claro.

    document.body.classList.toggle("light-mode", modoClaroActivo); // Pone los estilos claros si corresponde, o vuelve a los oscuros.

    if (themeToggle) {                                             // Comprueba que el botón de tema exista en la página.
        themeToggle.textContent = modoClaroActivo ? "🌙 Modo oscuro" : "☀️ Modo claro"; // Cambia el texto visible del botón.
        themeToggle.setAttribute(                                  // Cambia la etiqueta descriptiva para lectura en voz alta.
            "aria-label",                                          // Indica qué atributo se va a actualizar.
            modoClaroActivo ? "Activar modo oscuro" : "Activar modo claro" // Escribe la descripción según el modo actual.
        );                                                         // Termina de actualizar la etiqueta de accesibilidad.
        themeToggle.setAttribute(                                  // Cambia el cartelito que aparece al apoyar el puntero.
            "title",                                               // Indica que se modifica el texto emergente.
            modoClaroActivo ? "Activar modo oscuro" : "Activar modo claro" // Escribe el mensaje según el modo actual.
        );                                                         // Termina de actualizar el texto emergente.
    }                                                              // Cierra la comprobación del botón.
}                                                                  // Cierra la función que aplica el tema.

// =========================================================
// BLOQUE 4: Cargar el tema guardado al abrir la aplicación
// Revisa cómo dejaste el tema la última vez y lo aplica apenas entra.
// =========================================================
const temaGuardado = obtenerTemaGuardado();                        // Consulta en la memoria si ya había un tema guardado.
const temaInicial = temaGuardado === "light" ? "light" : "dark";   // Si era claro arranca claro; si no, arranca oscuro.
aplicarTema(temaInicial);                                          // Aplica ese tema ni bien se carga la página.

// =========================================================
// BLOQUE 5: Cambiar y guardar el tema al tocar el botón
// Alterna entre claro y oscuro cada vez que presionás el botón.
// =========================================================
if (themeToggle) {                                                 // Comprueba que el botón de tema exista.
    themeToggle.addEventListener("click", () => {                  // Espera a que el usuario presione el botón.
        const esModoClaro = document.body.classList.contains("light-mode"); // Revisa si la página ya está en modo claro.
        const nuevoTema = esModoClaro ? "dark" : "light";          // Elige el tema contrario al que está puesto.

        aplicarTema(nuevoTema);                                    // Muestra en pantalla el nuevo tema.
        guardarTema(nuevoTema);                                    // Guarda el cambio para recordarlo al volver a abrir la aplicación.
    });                                                            // Termina la acción al presionar el botón.
}                                                                  // Cierra la comprobación del botón.

// =========================================================
// BLOQUE 6: Menú desplegable para pantallas chicas
// Abre y cierra los enlaces de navegación al tocar el botón del menú.
// =========================================================
if (menuBtn && navMenu) {                                          // Comprueba que existan tanto el botón como la lista del menú.
    menuBtn.addEventListener("click", () => {                      // Espera a que el usuario toque el botón del menú.
        navMenu.classList.toggle("active");                        // Muestra el menú si estaba oculto, o lo esconde si estaba visible.
        const menuAbierto = navMenu.classList.contains("active");  // Revisa si el menú quedó abierto o cerrado.
        menuBtn.setAttribute("aria-label", menuAbierto ? "Cerrar menú" : "Abrir menú"); // Actualiza el texto descriptivo del botón.
    });                                                            // Termina la acción al tocar el menú.
}                                                                  // Cierra la comprobación del menú.

// =========================================================
// BLOQUE 7: Visor ampliado de fotos de proyectos sin perder la posición
// Abre y cierra las imágenes en grande manteniendo la pantalla en el mismo lugar.
// =========================================================
enlacesProyectos.forEach((enlace) => {                             // Recorre cada foto tocable de los proyectos.
    enlace.addEventListener("click", (evento) => {                 // Espera a que el usuario haga clic en una foto.
        evento.preventDefault();                                   // Evita que la página salte o cambie de lugar.
        const idVisor = enlace.getAttribute("href");               // Obtiene el identificador de la imagen ampliada correspondiente.
        const visor = document.querySelector(idVisor);             // Busca esa ventana de imagen ampliada en el documento.

        if (visor) {                                               // Comprueba que esa ventana ampliada exista.
            visor.classList.add("abierto");                        // Muestra la foto en pantalla completa sin mover el desplazamiento.
        }                                                          // Cierra la comprobación del visor.
    });                                                            // Termina la acción al tocar la foto.
});                                                                // Termina el recorrido de las fotos.

cierresVisor.forEach((botonCerrar) => {                            // Recorre cada contenedor que sirve para cerrar la foto ampliada.
    botonCerrar.addEventListener("click", (evento) => {            // Espera a que el usuario haga clic para cerrar la imagen.
        evento.preventDefault();                                   // Evita que la página suba al inicio de la sección Proyectos.
        const visor = botonCerrar.closest(".lightbox");            // Busca la ventana ampliada que contiene este cierre.

        if (visor) {                                               // Comprueba que encontró la ventana abierta.
            visor.classList.remove("abierto");                     // Oculta la imagen ampliada dejando la pantalla donde estaba.
        }                                                          // Cierra la comprobación del visor.
    });                                                            // Termina la acción al cerrar.
});                                                                // Termina el recorrido de los cierres.

document.addEventListener("keydown", (evento) => {                 // Escucha las teclas que presiona el usuario.
    if (evento.key === "Escape") {                                 // Comprueba si presionó la tecla Escape.
        const visorAbierto = document.querySelector(".lightbox.abierto"); // Busca si hay alguna foto ampliada abierta.

        if (visorAbierto) {                                        // Comprueba si realmente había una foto abierta.
            visorAbierto.classList.remove("abierto");              // Cierra la foto ampliada sin mover la página.
        }                                                          // Cierra la comprobación.
    }                                                              // Cierra la comprobación de la tecla Escape.
});                                                                // Termina el escucha de teclado.

// =========================================================
// BLOQUE 8: Registro de la aplicación instalable (funcionamiento sin conexión)
// Registra el archivo sw.js para habilitar la instalación desde el navegador.
// =========================================================
if ("serviceWorker" in navigator) {                                // Comprueba si el navegador admite aplicaciones instalables.
    window.addEventListener("load", () => {                        // Espera a que termine de cargar toda la página.
        navigator.serviceWorker.register("./sw.js").catch(() => {  // Registra el archivo sw.js para habilitar instalación y caché.
            // Si se abre como archivo local sin servidor, simplemente no registra el servicio.
        });                                                        // Cierra el registro del servicio.
    });                                                            // Cierra el evento de carga completa.
}                                                                  // Cierra la comprobación de compatibilidad.
