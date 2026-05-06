let rangos = [
    [1, 9],
    [10, 19],
    [20, 29],
    [30, 39],
    [40, 49],
    [50, 59],
    [60, 69],
    [70, 79],
    [80, 89]
];


let carton = [];


function aleatorioEntre(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function mezclarArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = aleatorioEntre(0, i);
        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
}

function elegirNumerosDeRango(min, max, cantidad) {
    let pool = [];
    for (let n = min; n <= max; n++) {
        pool.push(n);
    }

    mezclarArray(pool);

    let elegidos = pool.slice(0, cantidad);
    elegidos.sort(function(a, b) { return a - b; });

    return elegidos;
}

function generarCarton() {
    carton = [];
    for (let f = 0; f < 3; f++) {
        carton[f] = [];
        for (let c = 0; c < 9; c++) {
            carton[f][c] = null;
        }
    }

    let cantidades = [1, 1, 1, 1, 1, 1, 1, 1, 1];

    let extras = 6;
    while (extras > 0) {
        let col = aleatorioEntre(0, 8);
        if (cantidades[col] < 2) {
            cantidades[col]++;
            extras--;
        }
    }

    for (let c = 0; c < 9; c++) {
        let min = rangos[c][0];
        let max = rangos[c][1];
        let nums = elegirNumerosDeRango(min, max, cantidades[c]);

        let filasDisponibles = [0, 1, 2];
        mezclarArray(filasDisponibles);

        let filasElegidas = filasDisponibles.slice(0, cantidades[c]);
        filasElegidas.sort(function(a, b) { return a - b; });

        for (let k = 0; k < nums.length; k++) {
            carton[filasElegidas[k]][c] = nums[k];
        }
    }
}

function construirTabla() {
    let contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";

    let tabla = document.createElement("table");
    let thead = document.createElement("thead");
    let trCabecera = document.createElement("tr");
    let cabeceras = ["1..9", "10..19", "20..29", "30..39", "40..49", "50..59", "60..69", "70..79", "80..89"];

    for (let c = 0; c < cabeceras.length; c++) {
        let th = document.createElement("th");
        th.textContent = cabeceras[c];
        trCabecera.appendChild(th);
    }

    thead.appendChild(trCabecera);
    tabla.appendChild(thead);

    let tbody = document.createElement("tbody");

    for (let f = 0; f < 3; f++) {
        let tr = document.createElement("tr");

        for (let c = 0; c < 9; c++) {
            let td = document.createElement("td");
            let valor = carton[f][c];

            if (valor !== null) {
                let bola = document.createElement("div");
                bola.className = "bola";
                bola.textContent = valor;
                td.appendChild(bola);
            }

            tr.appendChild(td);
        }

        tbody.appendChild(tr);
    }

    tabla.appendChild(tbody);
    contenedor.appendChild(tabla);
}

function nuevoCarton() {
    generarCarton();
    construirTabla();
}


window.onload = function() {
    document.getElementById("btnNuevo").addEventListener("click", nuevoCarton);
    nuevoCarton();
};