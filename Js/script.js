const menuBtn = document.querySelector("#menu-btn");
const navMenu = document.querySelector(".nav-links");
const themeToggle = document.querySelector("#theme-toggle");

// El sitio inicia siempre en modo oscuro.
document.body.classList.remove("light-mode");
if (themeToggle) {
    themeToggle.textContent = "☀️ Modo claro";
    themeToggle.setAttribute("aria-label", "Activar modo claro");
    themeToggle.setAttribute("title", "Activar modo claro");
}

// Menú de navegación adaptable.
if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        const menuAbierto = navMenu.classList.contains("active");
        menuBtn.setAttribute("aria-label", menuAbierto ? "Cerrar menú" : "Abrir menú");
    });
}

// Alternar entre modo oscuro y claro.
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const modoClaroActivo = document.body.classList.toggle("light-mode");

        themeToggle.textContent = modoClaroActivo ? "🌙 Modo oscuro" : "☀️ Modo claro";
        themeToggle.setAttribute(
            "aria-label",
            modoClaroActivo ? "Activar modo oscuro" : "Activar modo claro"
        );
        themeToggle.setAttribute(
            "title",
            modoClaroActivo ? "Activar modo oscuro" : "Activar modo claro"
        );
    });
}

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then((registro) => {
                console.log("Service Worker registrado correctamente");
                console.log(registro);
            })
            .catch((error) => {
                console.error("Error al registrar el Service Worker:", error);
            });
    });
}
