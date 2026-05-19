

function animarBarras() {
    const barras = document.querySelectorAll(".res-barra");
    if (!barras.length) return;
    barras.forEach((barra) => {
        const pct = barra.getAttribute("data-pct");
        barra.style.width = "0%";
        setTimeout(() => {
            barra.style.width = pct + "%";
        }, 150);
    });
}

window.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("contenido");
    if (!contenedor) return;

    const observer = new MutationObserver(() => {
        if (document.querySelector(".res-barra")) {
            animarBarras();
        }
    });

    observer.observe(contenedor, { childList: true, subtree: true });
});