
class Agujero {
    constructor(posicion) {
        this.posicion        = posicion;  
        this.tieneTopo       = false;     
        this.tiempoAparecido = null;     
        this.timeoutEscape   = null;      
        this.elemento        = null;      
    }
}

let agujeros       = [];
let aciertos       = 0;
let fallos         = 0;
let intervaloJuego = null;


function crearCuadricula() {
    let cuadricula = document.getElementById("cuadricula");
    cuadricula.textContent = "";
    agujeros = [];

    for (let i = 0; i < 9; i++) {

        let agujero = new Agujero(i);

        let div = document.createElement("div");
        div.classList.add("agujero");
        div.setAttribute("id", "agujero" + i);

        agujero.elemento = div;


        div.addEventListener("click", function() {
            clicEnAgujero(agujero);
        });

        cuadricula.appendChild(div);
        agujeros.push(agujero);
    }
}

function aparecerTopo() {
    let libres = [];
    for (let i = 0; i < agujeros.length; i++) {
        if (agujeros[i].tieneTopo === false) {
            libres.push(agujeros[i]);
        }
    }

    if (libres.length === 0) {
        return;
    }

    let indice  = Math.floor(Math.random() * libres.length);
    let agujero = libres[indice];

    agujero.tieneTopo = true;
    agujero.tiempoAparecido = new Date();
    agujero.elemento.classList.add("con-topo");
    agujero.elemento.textContent = "🐁";

    agujero.timeoutEscape = setTimeout(function() {
        escaparTopo(agujero);
    }, 1500);
}

function escaparTopo(agujero) {
    if (agujero.tieneTopo === false) {
        return;
    }
o
    agujero.tieneTopo            = false;
    agujero.elemento.textContent = "";
    agujero.elemento.classList.remove("con-topo");
    agujero.elemento.classList.add("fallo");

    fallos++;
    document.getElementById("fallos").textContent = fallos;


    setTimeout(function() {
        agujero.elemento.classList.remove("fallo");
    }, 400);
}


function clicEnAgujero(agujero) {
    if (agujero.tieneTopo === false) {
        return;
    }

    clearTimeout(agujero.timeoutEscape);
    agujero.timeoutEscape = null;

    agujero.tieneTopo            = false;
    agujero.elemento.textContent = "";
    agujero.elemento.classList.remove("con-topo");
    agujero.elemento.classList.add("acierto");

    aciertos++;
    document.getElementById("aciertos").textContent = aciertos;

    setTimeout(function() {
        agujero.elemento.classList.remove("acierto");
    }, 400);
}


function iniciarJuego() {
    if (intervaloJuego !== null) {
        return;
    }

    aciertos = 0;
    fallos   = 0;
    document.getElementById("aciertos").textContent = 0;
    document.getElementById("fallos").textContent   = 0;

    intervaloJuego = setInterval(function() {
        aparecerTopo();
    }, 1200);
}

function detenerJuego() {
    if (intervaloJuego !== null) {
        clearInterval(intervaloJuego);
        intervaloJuego = null;
    }

    for (let i = 0; i < agujeros.length; i++) {
        if (agujeros[i].timeoutEscape !== null) {
            clearTimeout(agujeros[i].timeoutEscape);
            agujeros[i].timeoutEscape = null;
        }
        agujeros[i].tieneTopo            = false;
        agujeros[i].elemento.textContent = "";
        agujeros[i].elemento.classList.remove("con-topo", "acierto", "fallo");
    }
}


window.onload = function() {
    crearCuadricula();
    document.getElementById("btnIniciar").addEventListener("click", iniciarJuego);
    document.getElementById("btnDetener").addEventListener("click", detenerJuego);
};