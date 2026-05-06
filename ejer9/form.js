let listaTareas = [];

function crearTarjeta(tarea) {
    let ul = document.getElementById("listaTareas");

    let li = document.createElement("li");
    li.classList.add("tarjeta");
    li.classList.add(tarea.prioridad);   

    let titulo = document.createElement("div");
    titulo.classList.add("tarjeta-titulo");
    titulo.textContent = tarea.titulo;

    let descripcion = document.createElement("div");
    descripcion.classList.add("tarjeta-descripcion");
    descripcion.textContent = tarea.descripcion;

    let fila = document.createElement("div");
    fila.classList.add("tarjeta-fila");

    let spanTiempo = document.createElement("span");
    spanTiempo.classList.add("tarjeta-tiempo");
    spanTiempo.textContent = "⏱ " + tarea.tiempoRestante + "s";

    let btnEliminar = document.createElement("button");
    btnEliminar.classList.add("btnEliminar");
    btnEliminar.textContent = "Eliminar";

    btnEliminar.addEventListener("click", function() {
        eliminarTarea(tarea, li);
    });

    fila.appendChild(spanTiempo);
    fila.appendChild(btnEliminar);

    li.appendChild(titulo);
    li.appendChild(descripcion);
    li.appendChild(fila);

    ul.appendChild(li);

    tarea.elemento    = li;
    tarea.spanTiempo  = spanTiempo;
    tarea.btnEliminar = btnEliminar;

    tarea.idIntervalo = setInterval(function() {
        tarea.tiempoRestante--;
        spanTiempo.textContent = "⏱ " + tarea.tiempoRestante + "s";

        if (tarea.tiempoRestante <= 5 && tarea.tiempoRestante > 0) {
            spanTiempo.classList.add("urgente");
        }

        if (tarea.tiempoRestante <= 0) {
            expirarTarea(tarea);
        }

    }, 1000);
}

function expirarTarea(tarea) {
    clearInterval(tarea.idIntervalo);
    tarea.idIntervalo = null;

    tarea.elemento.classList.add("expirada");
    tarea.spanTiempo.classList.remove("urgente");
    tarea.spanTiempo.classList.add("expirado-texto");
    tarea.spanTiempo.textContent = "⛔ Expirada";

    tarea.btnEliminar.disabled = true;
}

function eliminarTarea(tarea, li) {
    if (tarea.idIntervalo !== null) {
        clearInterval(tarea.idIntervalo);
        tarea.idIntervalo = null;
    }

    li.classList.add("desapareciendo");

    setTimeout(function() {
        li.remove();

        for (let i = 0; i < listaTareas.length; i++) {
            if (listaTareas[i] === tarea) {
                listaTareas.splice(i, 1);
                break;
            }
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

    let titulo = document.getElementById("titulo").value.trim();
    let descripcion = document.getElementById("descripcion").value.trim();
    let prioridad = document.getElementById("prioridad").value;
    let tiempo = parseInt(document.getElementById("tiempo").value);

    if (titulo === "") {
        alert("El título no puede estar vacío");
        return;
    }

    if (tiempo < 1) {
        alert("Introduce un tiempo válido en segundos");
        return;
    }

    let tarea = {};
    tarea.titulo = titulo;
    tarea.descripcion = descripcion;
    tarea.prioridad = prioridad;
    tarea.tiempoRestante = tiempo;
    tarea.idIntervalo = null;   
    tarea.elemento = null;
    tarea.spanTiempo = null;
    tarea.btnEliminar = null;

    listaTareas.push(tarea);

    crearTarjeta(tarea);

    document.getElementById("titulo").value      = "";
    document.getElementById("descripcion").value = "";
    document.getElementById("tiempo").value      = "";

    mostrarMensaje("✔ Tarea \"" + titulo + "\" añadida correctamente");
}

window.onload = function() {
    document.getElementById("formulario").addEventListener("submit", procesarFormulario);
};