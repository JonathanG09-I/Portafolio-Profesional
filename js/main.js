// ==============================
// MODO CLARO Y OSCURO
// ==============================

const themeBtn = document.getElementById("themeBtn");

// Recuperar el tema guardado o utilizar oscuro por defecto
const savedTheme = localStorage.getItem("theme");
const initialTheme = savedTheme === "light" ? "light" : "dark";

// Aplicar el tema seleccionado
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    // Cambiar el símbolo del botón
    themeBtn.textContent = theme === "dark" ? "☀" : "☾";

    // Actualizar la descripción accesible
    themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Activar modo claro" : "Activar modo oscuro"
    );

    // Guardar la preferencia
    localStorage.setItem("theme", theme);
}

// Establecer el tema inicial
applyTheme(initialTheme);

// Cambiar de tema al pulsar el botón
themeBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
});

// ==============================
// MENÚ RESPONSIVE
// ==============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Abrir y cerrar el menú
menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuBtn.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú" : "Abrir menú"
    );
});

// Cerrar el menú al seleccionar una sección
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Abrir menú");
    });
});


// ==============================
// SCROLL REVEAL
// ==============================

// Comprobar si el navegador permite estas animaciones
const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (
    "IntersectionObserver" in window &&
    !prefersReducedMotion
) {
    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right, .reveal-stagger > *"
    );

    if (revealElements.length > 0) {

        // Preparar los elementos para la animación
        document.documentElement.classList.add("reveal-ready");

        // Detectar cuándo los elementos entran en pantalla
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        // Mostrar el elemento
                        entry.target.classList.add("is-visible");

                        // Dejar de observarlo después de aparecer
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        // Observar todos los elementos seleccionados
        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    }
}
