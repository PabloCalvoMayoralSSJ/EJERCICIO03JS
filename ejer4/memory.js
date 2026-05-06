let imagenesDisponibles = ["🐶", "🐱", "🐸", "🦊", "🐼", "🦁", "🐨", "🐯"];


let TEXTO_REVERSO = "?";


let cartas = [];


let cartaSeleccionada1 = null;
let cartaSeleccionada2 = null;
let bloqueado          = false;   

let parejasEncontradas = 0;
let intentosTotales    = 0;


function mezclarCartas() {
    cartas.sort(function() {
        return Math.random() - 0.5;
    });
}


function crearCartas() {
    cartas = [];

    for (let i = 0; i < imagenesDisponibles.length; i++) {
        cartas.push({
            id:         imagenesDisponibles[i],
            encontrada: false,
            volteada:   false,
            elemento:   null    
        });
        cartas.push({
            id:         imagenesDisponibles[i],
            encontrada: false,
            volteada:   false,
            elemento:   null
        });
    }

    mezclarCartas();
}

function generarTablero() {
    let tablero = document.getElementById("tablero");
    tablero.textContent = "";

    for (let i = 0; i < cartas.length; i++) {
        let carta = cartas[i];

        let div = document.createElement("div");
        div.classList.add("carta");
        div.setAttribute("id", "carta" + i);
        div.textContent = TEXTO_REVERSO;    

        carta.elemento = div;

        div.addEventListener("click", function() {
            clicEnCarta(carta);
        });

        tablero.appendChild(div);
    }
}


function voltearCarta(carta) {
    carta.volteada          = true;
    carta.elemento.textContent = carta.id;      
    carta.elemento.classList.add("volteada");
}

function ocultarCarta(carta) {
    carta.volteada             = false;
    carta.elemento.textContent = TEXTO_REVERSO;
    carta.elemento.classList.remove("volteada");
    carta.elemento.classList.remove("error");
}

function marcarEncontradas(carta1, carta2) {
    carta1.encontrada = true;
    carta2.encontrada = true;
    carta1.elemento.classList.add("encontrada");
    carta2.elemento.classList.add("encontrada");
}

function comprobarPareja() {
    intentosTotales++;
    document.getElementById("intentos").textContent = intentosTotales;

    if (cartaSeleccionada1.id === cartaSeleccionada2.id) {
        
        marcarEncontradas(cartaSeleccionada1, cartaSeleccionada2);

        parejasEncontradas++;
        document.getElementById("parejas").textContent = parejasEncontradas;

        cartaSeleccionada1 = null;
        cartaSeleccionada2 = null;
        bloqueado          = false;

        
        if (parejasEncontradas === imagenesDisponibles.length) {
            setTimeout(function() {
                alert("¡Enhorabuena! Has encontrado todas las parejas en " + intentosTotales + " intentos.");
            }, 300);
        }

    } else {

        cartaSeleccionada1.elemento.classList.add("error");
        cartaSeleccionada2.elemento.classList.add("error");

 
        let aux1 = cartaSeleccionada1;
        let aux2 = cartaSeleccionada2;

        cartaSeleccionada1 = null;
        cartaSeleccionada2 = null;

        setTimeout(function() {
            ocultarCarta(aux1);
            ocultarCarta(aux2);
            bloqueado = false;
        }, 1000);
    }
}


function clicEnCarta(carta) {
    if (bloqueado)        return;
    if (carta.encontrada) return;
    if (carta.volteada)   return;

    voltearCarta(carta);

    if (cartaSeleccionada1 === null) {
        
        cartaSeleccionada1 = carta;
    } else {
  
        cartaSeleccionada2 = carta;
        bloqueado          = true;
        comprobarPareja();
    }
}


function nuevaPartida() {
    parejasEncontradas = 0;
    intentosTotales    = 0;
    cartaSeleccionada1 = null;
    cartaSeleccionada2 = null;
    bloqueado          = false;

    document.getElementById("parejas").textContent  = 0;
    document.getElementById("intentos").textContent = 0;

    crearCartas();
    generarTablero();
}


window.onload = function() {
    document.getElementById("btnNueva").addEventListener("click", nuevaPartida);
    nuevaPartida();
};