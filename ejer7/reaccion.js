let objetivo = {};
objetivo.posX = 0;       
objetivo.posY = 0;       
objetivo.visible = false;   
objetivo.tiempoAparece = 1500;    
 
let puntos = 0;
let record = 0;
let tiempoRestante = 30;
 
let intervaloJuego = null;  
let intervaloCuentaAtras = null; 
let timeoutEscape = null;   

function aleatorioEntre(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function mostrarObjetivo() {
    let elemento = document.getElementById("objetivo");
 
    let maxX = 700;
    let maxY = 400;
 
    objetivo.posX = aleatorioEntre(10, maxX);
    objetivo.posY = aleatorioEntre(10, maxY);
    objetivo.visible = true;
 
    elemento.style.left = objetivo.posX + "px";
    elemento.style.top  = objetivo.posY + "px";
 
    elemento.classList.add("visible");
    elemento.classList.add("aparecer");
 
    setTimeout(function() {
        elemento.classList.remove("aparecer");
    }, 200);

    actualizarNivel(elemento);

    timeoutEscape = setTimeout(function() {
        ocultarObjetivo();
    }, objetivo.tiempoAparece);
}

function ocultarObjetivo() {
    let elemento = document.getElementById("objetivo");
 
    objetivo.visible = false;
 
    elemento.classList.add("desaparecer");
 
    setTimeout(function() {
        elemento.classList.remove("visible");
        elemento.classList.remove("desaparecer");
    }, 300);
}

function actualizarNivel(elemento) {
    elemento.classList.remove("nivel2", "nivel3");
 
    if (puntos >= 20) {
        elemento.classList.add("nivel3");
        objetivo.tiempoAparece = 800;    
    } else if (puntos >= 10) {
        elemento.classList.add("nivel2");
        objetivo.tiempoAparece = 1100;
    } else {
        objetivo.tiempoAparece = 1500;
    }
}

function clicObjetivo() {
    if (objetivo.visible === false) {
        return;
    }

    clearTimeout(timeoutEscape);
    timeoutEscape = null;
 
    puntos++;
    document.getElementById("puntos").textContent = puntos;
 
    ocultarObjetivo();
}


function iniciarJuego() {
    puntos         = 0;
    tiempoRestante = 30;
 
    document.getElementById("puntos").textContent = 0;
    document.getElementById("tiempo").textContent = 30;
    document.getElementById("pantallaInicio").classList.add("oculta");
 
    intervaloJuego = setInterval(function() {
        if (objetivo.visible === false) {
            mostrarObjetivo();
        }
    }, 2000);

    intervaloCuentaAtras = setInterval(function() {
        tiempoRestante--;
        document.getElementById("tiempo").textContent = tiempoRestante;
 
        if (tiempoRestante <= 0) {
            terminarJuego();
        }
    }, 1000);
 
    mostrarObjetivo();
}

function terminarJuego() {
    clearInterval(intervaloJuego);
    clearInterval(intervaloCuentaAtras);
    intervaloJuego       = null;
    intervaloCuentaAtras = null;
 
    if (timeoutEscape !== null) {
        clearTimeout(timeoutEscape);
        timeoutEscape = null;
    }
 
    ocultarObjetivo();
 

    if (puntos > record) {
        record = puntos;
        document.getElementById("record").textContent = record;
    }
    setTimeout(function() {
        let pantalla = document.getElementById("pantallaInicio");
        pantalla.classList.remove("oculta");
        pantalla.querySelector("h1").textContent = "¡Tiempo!";
        pantalla.querySelector("p").textContent  = "Has conseguido " + puntos + " puntos. Récord: " + record;
        pantalla.querySelector("button").textContent = "Jugar de nuevo";
    }, 400);
}
window.onload = function() {
    document.getElementById("btnIniciar").addEventListener("click", iniciarJuego);
    document.getElementById("objetivo").addEventListener("click", clicObjetivo);
};