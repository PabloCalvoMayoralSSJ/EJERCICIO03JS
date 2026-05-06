
let botones = [];

let botonA = {};
botonA.id = "verde";
botonA.color = "verde";

let botonB = {};
botonB.id = "rojo";
botonB.color = "rojo";

let botonC = {};
botonC.id = "azul";
botonC.color = "azul";

let botonD = {};
botonD.id = "amarillo";
botonD.color = "amarillo";

botones.push(botonA);
botones.push(botonB);
botones.push(botonC);
botones.push(botonD);


let secuencia        = [];    
let secuenciaJugador = [];    
let nivel            = 0;
let record           = 0;
let esperandoJugador = false;

function iluminarBoton(id) {
    document.getElementById(id).classList.add("activo");

    setTimeout(function() {
        document.getElementById(id).classList.remove("activo");
    }, 400);
}

function reproducirSecuencia() {
    esperandoJugador = false;
    mostrarMensaje("Observa la secuencia...");

    let contador = 0;

    let intervalo = setInterval(function() {
        
        if (contador > 0) {
            document.getElementById(secuencia[contador - 1]).classList.remove("activo");
        }

        if (contador < secuencia.length) {
            
            document.getElementById(secuencia[contador]).classList.add("activo");
            contador++;
        } else {
            clearInterval(intervalo);
            esperandoJugador = true;
            secuenciaJugador = [];
            mostrarMensaje("¡Tu turno! Repite la secuencia");
        }
    }, 700);
}


function siguienteNivel() {
    nivel++;
    document.getElementById("nivel").textContent = nivel;

    
    let indice = Math.floor(Math.random() * botones.length);
    secuencia.push(botones[indice].id);

    reproducirSecuencia();
}


function clicBoton(boton) {
    if (esperandoJugador === false) {
        return;
    }

    
    iluminarBoton(boton.id);

    
    secuenciaJugador.push(boton.id);

    
    let posicion = secuenciaJugador.length - 1;

    if (secuenciaJugador[posicion] !== secuencia[posicion]) {
        
        esperandoJugador = false;
        mostrarMensaje("¡Error! Perdiste en el nivel " + nivel);
        flashError();
        return;
    }

    if (secuenciaJugador.length === secuencia.length) {
        esperandoJugador = false;
        mostrarMensaje("¡Correcto!");

        if (nivel > record) {
            record = nivel;
            document.getElementById("record").textContent = record;
        }


        setTimeout(function() {
            siguienteNivel();
        }, 1000);
    }
}


function flashError() {
    for (let i = 0; i < botones.length; i++) {
        document.getElementById(botones[i].id).classList.add("error");
    }

    setTimeout(function() {
        for (let i = 0; i < botones.length; i++) {
            document.getElementById(botones[i].id).classList.remove("error");
        }
    }, 600);
}


function mostrarMensaje(texto) {
    document.getElementById("mensaje").textContent = texto;
}

-
function iniciarJuego() {
    secuencia = [];
    secuenciaJugador = [];
    nivel = 0;
    esperandoJugador = false;

    document.getElementById("nivel").textContent = 0;

    siguienteNivel();
}


window.onload = function() {
    for (let i = 0; i < botones.length; i++) {
        document.getElementById(botones[i].id).addEventListener("click", function() {
            clicBoton(botones[i]);
        });
    }

    document.getElementById("btnIniciar").addEventListener("click", iniciarJuego);
};