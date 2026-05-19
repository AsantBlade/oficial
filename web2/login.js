
let usuarioActivo = null;

/* init*/
window.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("contenido");
    contenedor.style.transition = "opacity 0.3s ease";
    cargarSeccion("login");
});

/* seccion*/
function iniciarSesion() {
    const nombre  = document.getElementById("login-nombre").value.trim();
    const pass    = document.getElementById("login-pass").value.trim();
    const errorEl = document.getElementById("login-error");

    if (!nombre || !pass) {
        errorEl.textContent = "Completa todos los campos.";
        return;
    }

    /* Acepta cualquier usuario y contraseña */
    usuarioActivo = { nombre };
    errorEl.textContent = "";
    mostrarNavCompleto();
    cargarPerfil();
}

 
function cargarPerfil() {
    const contenedor = document.getElementById("contenido");
    contenedor.style.opacity = "0";
    fetch("secciones/perfil.html")
        .then(res => res.text())
        .then(html => {
            contenedor.innerHTML = html;
            setTimeout(() => { contenedor.style.opacity = "1"; }, 60);
            document.getElementById("perfil-bienvenida").textContent =
                "Bienvenido, " + usuarioActivo.nombre + " 👋";
            document.getElementById("perfil-rol").textContent =
                "Sesión activa";
        });
}

/* fin de sesion */
function cerrarSesion() {
    usuarioActivo = null;
    ocultarNavCompleto();
    cargarSeccion("login");
}

/* nav */
function mostrarNavCompleto() {
    document.getElementById("nav-principal").innerHTML = `
        <button onclick="cargarPerfil()">👤 ${usuarioActivo.nombre}</button>
        <button onclick="cargarSeccion('inicio')">Inicio</button>
        <button onclick="cargarSeccion('capacitacion')">Capacitación</button>
        <button onclick="cargarSeccion('simulacion')">Simulación</button>
        <button onclick="cargarSeccion('resultados')">Resultados</button>
        <button onclick="cerrarSesion()" class="btn-nav-logout">Salir</button>
    `;
}


function ocultarNavCompleto() {
    document.getElementById("nav-principal").innerHTML = `
        <button onclick="cargarSeccion('login')">Iniciar sesión</button>
    `;
}