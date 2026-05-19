/* === CARGA DE SECCIONES === */
async function cargarSeccion(nombre) {
    const contenedor = document.getElementById("contenido");
    contenedor.style.opacity = "0";
    try {
        const res = await fetch(`secciones/${nombre}.html`);
        if (!res.ok) throw new Error("Error al cargar sección");
        const html = await res.text();
        contenedor.innerHTML = html;
        setTimeout(() => { contenedor.style.opacity = "1"; }, 60);
    } catch (err) {
        contenedor.innerHTML = "<p style='color:#64748b;padding:40px;text-align:center;'>Error al cargar la sección.</p>";
        contenedor.style.opacity = "1";
    }
}

/* Cuestinario */
function evaluarQuiz() {
    const total = 10;
    let correctas = 0;
    let sinResponder = 0;

    for (let i = 1; i <= total; i++) {
        const respuesta = document.querySelector(`input[name="q${i}"]:checked`);
        if (!respuesta) {
            sinResponder++;
        } else if (respuesta.value === "correcto") {
            correctas++;
        }
    }

    const resultado = document.getElementById("resultadoQuiz");

    if (sinResponder > 0) {
        resultado.textContent = `⚠ Te faltan ${sinResponder} pregunta(s) por responder.`;
        resultado.style.color = "#f59e0b";
        return;
    }

    const porcentaje = Math.round((correctas / total) * 100);
    let mensaje = "";

    if (porcentaje === 100) {
        mensaje = "🏆 ¡Perfecto! Dominas el tema.";
    } else if (porcentaje >= 70) {
        mensaje = "✅ Buen resultado, sigue practicando.";
    } else {
        mensaje = "📚 Necesitas repasar el material.";
    }

    resultado.style.color = "#38bdf8";
    resultado.textContent =
        `Resultado: ${porcentaje}% (${correctas}/${total}) — ${mensaje}`;
}

/*  Chatbot*/
function toggleChat() {
    const body = document.getElementById("chat-body");
    body.style.display = body.style.display === "flex" ? "none" : "flex";
}

function enviarMensaje() {
    const input = document.getElementById("chat-input");
    const msg = input.value.trim().toLowerCase();
    if (!msg) return;
    agregar("Tú: " + msg);
    input.value = "";
    let resp = "No entiendo tu pregunta. Intenta con términos como: hola, cama, no enciende.";
    if (msg.includes("hola"))             resp = "Hola 👋 ¿en qué te ayudo?";
    else if (msg.includes("cama"))        resp = "Revisa que la cama caliente esté bien nivelada.";
    else if (msg.includes("no enciende")) resp = "Verifica la fuente de poder y las conexiones.";
    else if (msg.includes("asesor"))      resp = "En un momento lo comunicamos con un empleado.";
    setTimeout(() => agregar("Bot: " + resp), 400);
}

function agregar(texto) {
    const chat = document.getElementById("chat-mensajes");
    const div = document.createElement("div");
    div.textContent = texto;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}