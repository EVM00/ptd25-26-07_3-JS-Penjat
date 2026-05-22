let ArrayDiccionario = ["bakunin", "mahkno", "kropotkin", "malatesta", "durruti", "ametlla", "picant", "pany", "rectangle", "vagues", "gerra", "escurçó", "xarxa", "passaport", "realitat", "gruix", "gladiador", "pastanaga", "cargol", "porta"]
let PalabraSecreta;
let ArrayPalabraSecreta = [];
let ArrayPalabraGuiones = [];
let ArrayLetras = [];
let fallo = 0;
let errores_partida = 0;

let container = document.getElementById("imatge")
let container2 = document.getElementById("paraula")
let container3 = document.getElementById("output0")
let container4 = document.getElementById("input")
let text_ganar = document.getElementById("text_ganar");
let text_perder = document.getElementById("text_perder");

text_ganar.style.display = "none";
text_perder.style.display = "none";

function inicializar() {
    container2.value = "";
    container3.value = "";
    container4.value = "";

    text_ganar.style.display = "none";
    text_perder.style.display = "none";

    document.getElementById("input").disabled = false;

    ArrayDiccionario = ["bakunin", "mahkno", "kropotkin", "malatesta", "durruti", "ametlla", "picant", "pany", "rectangle", "vagues", "gerra", "escurçó", "xarxa", "passaport", "realitat", "gruix", "gladiador", "pastanaga", "cargol", "porta"];
    PalabraSecreta;
    ArrayPalabraSecreta = [];
    ArrayPalabraGuiones = [];
    ArrayLetras = [];
    errores_partida = 0;

    // Crea PalabraSecreta
    let index = Math.floor(Math.random() * ArrayDiccionario.length);
    PalabraSecreta = ArrayDiccionario[index];

    // Crea ArrayPalabraGuiones
    for (let i = 0; i < PalabraSecreta.length; i++) {
        ArrayPalabraGuiones.push("_");
    }

    // Crea ArrayPalabraSecreta
    for (let i = 0; i < PalabraSecreta.length; i++) {
        ArrayPalabraSecreta.push(PalabraSecreta[i]);
    }

    //Dibuja imagen inicial
    container.src =`./IMG/A${errores_partida}.png`;

    // Borra antigua palabra guiones
    container2.innerHTML = "";

    // Muestra por pantalla ArrayPalabraGuiones
    for (let i = 0; i < ArrayPalabraGuiones.length; i++) {
        container2.innerHTML += `${ArrayPalabraGuiones[i]} `;
    }

    // Inicializa ArrayLetras
    ArrayLetras = [];

    // Borra lista de letras por pantalla
    container3.innerHTML = "";
}

function enviar() {
    fallo = false;
    //llegeix lletra y la introdueix a ArrayLetras
    let letra_input = document.getElementById("input").value;
    container4.value = "";
    // Comprueba que la letra introducida es válida
    for (let i = 0; i < letra_input.length; i++) {
        if (letra_input[i] == " ") {
            alert("No se pueden introducir espacios");
            container4.value = "";
            return;
        } else if (letra_input.length > 1) {
            alert("Solo se puede introducir una letra");
            container4.value = "";
            return;
        } else if (letra_input.length == 0) {
            alert("Se debe introducir una letra");
            container4.value = "";
            return;
        } else if (!letra_input.match(/[a-z]/i)) {
            alert("Solo se pueden introducir letras");
            container4.value = "";
            return;
        } else if (letra_input == letra_input.toUpperCase()) {
            alert("Solo se pueden introducir letras minúsculas");
            container4.value = "";
            return;
        } else if (letra_input == "") { // NO FUNCIONAAAAAAAAAAAAAAAAAAAA T^T
            alert("Se debe introducir una letra");
            container4.value = "";
            return;
        }
        if (ArrayLetras.includes(letra_input)) {
            alert("Ya has introducido esta letra");
            container4.value = "";
            return;
        }
    }
    
    ArrayLetras.push(letra_input);

    // Comprueba si la letra introducida es correcta o no, y modifica ArrayPalabraGuiones y la muestra por pantalla
    for (let i = 0; i < ArrayPalabraSecreta.length; i++) {
        if (letra_input == ArrayPalabraSecreta[i]) {
            ArrayPalabraGuiones[i] = letra_input;
            container2.innerHTML = "";
            for (let j = 0; j < ArrayPalabraGuiones.length; j++) {
                container2.innerHTML += `${ArrayPalabraGuiones[j]} `;
            }
        }
        else { 
            fallo++;
        }
    }

    // cuenta el número de errores en la partida para dibujar la imagen correspondiente
    if (fallo == ArrayPalabraSecreta.length) {      
    errores_partida++;
    }


    Dibujar();

    // Reescribe laslistas de letras introducidas por pantalla
    container3.innerHTML = "";

    for (let k = 0; k < ArrayLetras.length; k++) {
            container3.innerHTML += `${ArrayLetras[k]}<br>`;
        }

    // ****************** FINAL DEL JUEGO ********************

    if (!ArrayPalabraGuiones.includes("_")) {
        alert("¡Has ganado!");
        document.getElementById("input").disabled = true;
        text_ganar.style.display = "block";

    }

    if (errores_partida >= 6) {
        alert("¡Has perdido! La palabra secreta era: " + PalabraSecreta);
        document.getElementById("input").disabled = true;
        text_perder.style.display = "block";
    }
}

function Dibujar() {
    switch (errores_partida) {
        case 0:
            container.src = `./IMG/A0.png`;
            break;
        case 1:
            container.src = `./IMG/A1.png`;
            break;
        case 2:
            container.src = `./IMG/A2.png`;
            break;
        case 3:
            container.src = `./IMG/A3.png`;
            break;
        case 4:
            container.src = `./IMG/A4.png`;
            break;
        case 5:
            container.src = `./IMG/A5.png`;
            break;
        case 6:
            container.src = `./IMG/A6.png`;
            break;
    }
}
