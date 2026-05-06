
let totalPiezas = 9;

let piezas = [];

let piezaSeleccionada = null;


function crearPiezas() {
    piezas = [];

    for (let i = 0; i < totalPiezas; i++) {
        let pieza          = {};
        pieza.posActual    = i;     
        pieza.posCorrecta  = i;     
        pieza.numero       = i + 1; 
        pieza.elemento     = null;  
        piezas.push(pieza);
    }
}


function mezclarPiezas() {
    piezas.sort(function() {
        return Math.random() - 0.5;
    });

    for (let i = 0; i < piezas.length; i++) {
        piezas[i].posActual = i;
    }
}


function generarTablero() {
    let tablero = document.getElementById("tablero");
    tablero.textContent = "";
    tablero.classList.remove("resuelto");

    piezaSeleccionada = null;

    for (let i = 0; i < piezas.length; i++) {
        let pieza = piezas[i];

        let div = document.createElement("div");
        div.classList.add("pieza");
        div.setAttribute("id", "pieza" + i);
        div.textContent = pieza.numero;  

        pieza.elemento = div;


        div.addEventListener("click", function() {
            clicEnPieza(pieza);
        });

        tablero.appendChild(div);
    }
}

function clicEnPieza(pieza) {
    if (piezaSeleccionada === null) {
        
        piezaSeleccionada = pieza;
        pieza.elemento.classList.add("seleccionada");

    } else if (piezaSeleccionada === pieza) {
    
        pieza.elemento.classList.remove("seleccionada");
        piezaSeleccionada = null;

    } else {
        
        intercambiarPiezas(piezaSeleccionada, pieza);
        piezaSeleccionada.elemento.classList.remove("seleccionada");
        piezaSeleccionada = null;

        comprobarVictoria();
    }
}

function intercambiarPiezas(piezaA, piezaB) {
    let numTemp = piezaA.numero;
    let posTemp = piezaA.posCorrecta;


    piezaA.numero = piezaB.numero;
    piezaA.posCorrecta = piezaB.posCorrecta;
    piezaA.elemento.textContent = piezaA.numero;

    
    piezaB.numero = numTemp;
    piezaB.posCorrecta = posTemp;
    piezaB.elemento.textContent = piezaB.numero;
}


function comprobarVictoria() {
    let resuelto = true;

    for (let i = 0; i < piezas.length; i++) {
        if (piezas[i].posActual !== piezas[i].posCorrecta) {
            resuelto = false;
        }
    }

    if (resuelto) {
        document.getElementById("tablero").classList.add("resuelto");


        setTimeout(function() {
            mostrarMensaje("¡Enhorabuena! ¡Puzzle resuelto!");
        }, 500);
    }
}


function mostrarMensaje(texto) {
    document.getElementById("mensaje").textContent = texto;
}


function nuevaPartida() {
    mostrarMensaje("Haz clic en dos piezas para intercambiarlas");
    crearPiezas();
    mezclarPiezas();
    generarTablero();
}


window.onload = function() {
    document.getElementById("btnNuevo").addEventListener("click", nuevaPartida);
    nuevaPartida();
};