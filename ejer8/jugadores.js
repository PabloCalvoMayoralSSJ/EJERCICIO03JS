let listaJugadores = [];
let jugadorSeleccionado = null;

function crearTarjeta(jugador) {
    let ul = document.getElementById("listaJugadores");

    let li = document.createElement("li");
    li.classList.add("tarjeta");
    li.classList.add(jugador.nivel);

    let info = document.createElement("div");
    info.classList.add("tarjeta-info");

     let nombre = document.createElement("span");
    nombre.classList.add("tarjeta-nombre");
    nombre.textContent = jugador.nombre;
 
    let detalle = document.createElement("span");
    detalle.classList.add("tarjeta-detalle");
    detalle.textContent = "Edad: " + jugador.edad + " · Nivel: " + jugador.nivel;
 
    info.appendChild(nombre);
    info.appendChild(detalle);

    let circuloColor = document.createElement("div");
    circuloColor.classList.add("tarjeta-color");
    circuloColor.style.backgroundColor = jugador.color;

    let btnEliminar = document.createElement("button");
    btnEliminar.classList.add("btnEliminar");
    btnEliminar.textContent = "Eliminar";
    
     btnEliminar.addEventListener("click", function() {
        eliminarJugador(jugador, li);
    });

     li.addEventListener("click", function() {
        seleccionarJugador(jugador, li);
    });

    li.appendChild(info);
    li.appendChild(circuloColor);
    li.appendChild(btnEliminar);
 
    ul.appendChild(li);

     jugador.elemento = li;
}

function seleccionarJugador(jugador, li) {
    if (jugadorSeleccionado !== null && jugadorSeleccionado !== jugador) {
        jugadorSeleccionado.elemento.classList.remove("seleccionada");
    }
 
    if (jugador.elemento.classList.contains("seleccionada")) {
        jugador.elemento.classList.remove("seleccionada");
        jugadorSeleccionado = null;
    } else {
        jugador.elemento.classList.add("seleccionada");
        jugadorSeleccionado = jugador;
    }
}

function eliminarJugador(jugador, li) {
    li.classList.add("desapareciendo");
 
    setTimeout(function() {
        li.remove();
 
        for (let i = 0; i < listaJugadores.length; i++) {
            if (listaJugadores[i] === jugador) {
                listaJugadores.splice(i, 1);
                break;
            }
        }
 
        if (jugadorSeleccionado === jugador) {
            jugadorSeleccionado = null;
        }
    }, 400);
}

function mostrarMensaje(texto) {
    let mensaje = document.getElementById("mensaje");
    mensaje.textContent = texto;
 
    setTimeout(function() {
        mensaje.textContent = "";
    }, 2000);
}

function procesarFormulario(event) {
    event.preventDefault(); 
 
    let nombre = document.getElementById("nombre").value.trim();
    let edad = document.getElementById("edad").value.trim();
    let nivel = document.getElementById("nivel").value;
    let color = document.getElementById("color").value;
 
    if (nombre === "") {
        alert("El nombre no puede estar vacío");
        return;
    }
 
    if (edad === "" || edad < 1 || edad > 99) {
        alert("Introduce una edad válida entre 1 y 99");
        return;
    }
 
    let jugador = {};
    jugador.nombre = nombre;
    jugador.edad = edad;
    jugador.nivel = nivel;
    jugador.color = color;
    jugador.elemento = null;   
 
    listaJugadores.push(jugador);
 
    crearTarjeta(jugador);
 
    document.getElementById("nombre").value = "";
    document.getElementById("edad").value = "";
 
    mostrarMensaje("✔ Jugador \"" + nombre + "\" añadido correctamente");
}

window.onload = function() {
    document.getElementById("formulario").addEventListener("submit", procesarFormulario);
};