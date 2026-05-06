
let intervaloActivo = null;


function apagarTodo() {
    document.getElementById("rojo").classList.remove("luz-rojo");
    document.getElementById("ambar").classList.remove("luz-ambar");
    document.getElementById("verde").classList.remove("luz-verde");
}

function detenerCiclo() {
    if (intervaloActivo !== null) {
        clearInterval(intervaloActivo);
        intervaloActivo = null;
    }
    apagarTodo();
}


function mostrarEstado(texto) {
    document.getElementById("estado").textContent = texto;
}


function cicloTradicional() {
    mostrarEstado("Rojo");

    let tick = 0;           
    let contParpadeo = 0; 
    let verdeEncendido = true;

    
    apagarTodo();
    document.getElementById("rojo").classList.add("luz-rojo");

    intervaloActivo = setInterval(function() {

        tick++;

        if (tick >= 1 && tick <= 5) {

        } else if (tick === 6) {
            apagarTodo();
            document.getElementById("verde").classList.add("luz-verde");
            mostrarEstado("Verde");
            
        } else if (tick >= 7 && tick <= 11) {

        } else if (tick >= 12 && tick <= 17) {
            mostrarEstado("Modo tradicional - Verde parpadeando");
            contParpadeo++;
            if (contParpadeo % 2 === 1) {
                document.getElementById("verde").classList.remove("luz-verde");
            } else {
                document.getElementById("verde").classList.add("luz-verde");
            }


        } else if (tick === 18) {
            apagarTodo();
            document.getElementById("ambar").classList.add("luz-ambar");
            mostrarEstado("Modo tradicional - Ámbar");

        } else if (tick === 19) {


        } else if (tick >= 20) {
            tick = 0;
            contParpadeo = 0;
            verdeEncendido = true;
            apagarTodo();
            document.getElementById("rojo").classList.add("luz-rojo");
            mostrarEstado("Modo tradicional - Rojo");
        }

    }, 1000);
}


function cicloRojoVerde() {
    mostrarEstado("Modo rojo/verde - cambia cada segundo");

    let estaRojo = true;
    apagarTodo();
    document.getElementById("rojo").classList.add("luz-rojo");

    intervaloActivo = setInterval(function() {
        if (estaRojo) {
            apagarTodo();
            document.getElementById("verde").classList.add("luz-verde");
            estaRojo = false;
        } else {
            apagarTodo();
            document.getElementById("rojo").classList.add("luz-rojo");
            estaRojo = true;
        }
    }, 1000);
}


function cicloAmbarParpadeo() {
    mostrarEstado("Modo ámbar parpadeando");

    let contador = 0;

    intervaloActivo = setInterval(function() {
        contador++;

        if (contador % 2 === 1) {
            document.getElementById("ambar").classList.add("luz-ambar");
        } else {
            document.getElementById("ambar").classList.remove("luz-ambar");
        }
    }, 1000);
}


window.onload = function() {
    document.getElementById("rojo").addEventListener("click", function() {
        detenerCiclo();
        cicloTradicional();
    });

    document.getElementById("ambar").addEventListener("click", function() {
        detenerCiclo();
        cicloRojoVerde();
    });

    document.getElementById("verde").addEventListener("click", function() {
        detenerCiclo();
        cicloAmbarParpadeo();
    });
};