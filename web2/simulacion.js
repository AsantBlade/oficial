

let paso = 0;
let headAnim = null;
let buildAnim = null;


function simEl(id) {
    return document.getElementById(id);
}

function setStep(n) {
    for (let i = 0; i <= 3; i++) {
        const el = simEl("step-" + i);
        if (el) el.classList.toggle("active", i <= n);
    }
    for (let i = 0; i <= 2; i++) {
        const line = simEl("line-" + i);
        if (line) line.classList.toggle("active", i < n);
    }
}

function limpiarError() {
    const el = simEl("sim-error");
    if (el) el.textContent = "";
}

function mostrarError(msg) {
    const el = simEl("sim-error");
    if (!el) return;
    el.textContent = "⚠ " + msg;
    setTimeout(() => { el.textContent = ""; }, 2500);
}

function encender() {
    if (paso >= 1) return mostrarError("La impresora ya está encendida.");
    paso = 1;
    limpiarError();

    simEl("screen").setAttribute("fill", "#0d2137");
    simEl("screen-text").setAttribute("fill", "#38bdf8");
    simEl("screen-text").textContent = "READY";
    simEl("led").setAttribute("fill", "#38bdf8");
    simEl("power-btn").setAttribute("fill", "#0d2137");
    simEl("power-icon").setAttribute("fill", "#38bdf8");
    simEl("estado").textContent = "Estado: Encendida";
    simEl("estado").style.color = "#22d3ee";
    simEl("sim-panel").className = "info-box sim-container estado-encendida";
    setStep(1);
}

function calentar() {
    if (paso < 1) return mostrarError("Primero enciende la impresora.");
    if (paso >= 2) return mostrarError("Ya está en proceso de calentamiento.");
    paso = 2;
    limpiarError();

    simEl("led").setAttribute("fill", "#f59e0b");
    simEl("screen-text").textContent = "HEAT...";
    simEl("screen-text").setAttribute("fill", "#f59e0b");
    simEl("bed").setAttribute("stroke", "#f59e0b");
    simEl("estado").textContent = "Estado: Calentando";
    simEl("estado").style.color = "#f59e0b";
    simEl("sim-panel").className = "info-box sim-container estado-calentando";

    let w = 0;
    const bar = simEl("heat-bar");
    const iv = setInterval(() => {
        w += 2;
        bar.setAttribute("width", w);
        if (w >= 160) clearInterval(iv);
    }, 25);

    setStep(2);
}

function imprimir() {
    if (paso < 2) return mostrarError("Falta calentar primero.");
    if (paso >= 3) return mostrarError("Ya se está imprimiendo.");
    paso = 3;
    limpiarError();

    simEl("led").setAttribute("fill", "#4ade80");
    simEl("screen-text").textContent = "PRINT";
    simEl("screen-text").setAttribute("fill", "#4ade80");
    simEl("estado").textContent = "Estado: Imprimiendo";
    simEl("estado").style.color = "#4ade80";
    simEl("sim-panel").className = "info-box sim-container estado-imprimiendo";

    const head      = simEl("head");
    const nozzle    = simEl("nozzle");
    const filamento = simEl("filamento");
    const objeto    = simEl("objeto");

    let x = 100, dir = 1, altura = 0;

    headAnim = setInterval(() => {
        x += 1.5 * dir;
        if (x >= 198) dir = -1;
        if (x <= 32)  dir = 1;
        const cx = x + 15;
        head.setAttribute("x", x);
        nozzle.setAttribute("points", `${cx},68 ${cx-5},78 ${cx+5},78`);
        filamento.setAttribute("x1", cx);
        filamento.setAttribute("x2", cx);
    }, 18);

    buildAnim = setInterval(() => {
        if (altura >= 28) { clearInterval(buildAnim); return; }
        altura += 0.4;
        objeto.setAttribute("height", altura);
        objeto.setAttribute("y", 100 - altura);
        objeto.setAttribute("x", 80);
        objeto.setAttribute("width", 80);
        filamento.setAttribute("y1", "78");
        filamento.setAttribute("y2", String(100 - altura));
    }, 30);

    setStep(3);
}

function resetSim() {
    paso = 0;
    clearInterval(headAnim);
    clearInterval(buildAnim);
    limpiarError();

    simEl("screen").setAttribute("fill", "#0a0f1e");
    simEl("screen-text").setAttribute("fill", "#475569");
    simEl("screen-text").textContent = "OFFLINE";
    simEl("led").setAttribute("fill", "#1e293b");
    simEl("power-btn").setAttribute("fill", "#111c30");
    simEl("power-icon").setAttribute("fill", "#475569");
    simEl("bed").setAttribute("stroke", "#1e3a5f");
    simEl("heat-bar").setAttribute("width", "0");
    simEl("head").setAttribute("x", "100");
    simEl("nozzle").setAttribute("points", "115,68 110,78 120,78");
    simEl("objeto").setAttribute("height", "0");
    simEl("objeto").setAttribute("width", "0");
    simEl("filamento").setAttribute("y2", "78");
    simEl("estado").textContent = "Estado: Apagada";
    simEl("estado").style.color = "";
    simEl("sim-panel").className = "info-box sim-container";
    setStep(0);
}