// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

//Declaracion de variables
let listaDeAmigos = [];

// La siguiente funcion verifica y agrega un amigo a la variable listaDeAmigos o registra un error si el campo esta vacio
function agregarAmigo() {
    let nombreIngresado = document.getElementById('amigo').value;
    if (nombreIngresado == "") {   
        alert("La casilla no puede estar en blanco, por favor ingresa un nombre");
    } else {
        listaDeAmigos.push(nombreIngresado);
        mostrarAmigo(nombreIngresado,true);
        document.getElementById('amigo').value = "";
        console.log(listaDeAmigos);
    }
}

// Esta funcion determina quien es el amigo secreto y lo muestra en pantalla
function sortearAmigo() {
    if (listaDeAmigos.length < 2) {
        alert("Por favor ingresa al menos dos nombres");
    } else {
        let indiceAmigo = Math.floor(Math.random() * listaDeAmigos.length);
        let amigoSecreto = listaDeAmigos[indiceAmigo];
        mostrarAmigo(amigoSecreto,false);
    }
}

// Esta funcion determina donde mostrar el amigo (en la lista o en el resultado)
function mostrarAmigo(amigo,esLista) {
    if (esLista == true) {
        mostrarEnLista(amigo,"listaAmigos");
    } else {
        mostrarEnLista(amigo,"resultado");
    }
}

// Esta funcion agrega un nuevo elemento a la lista en pantalla
function mostrarEnLista(texto, idElemento) {
    if (idElemento == "resultado") {
        limpiarLista("listaAmigos");
    }
    let elemento = document.getElementById(idElemento);
    let nuevoItem = document.createElement("li");
    nuevoItem.textContent = texto;
    elemento.appendChild(nuevoItem);
}

// Esta funcion reinicia la aplicacion
function reiniciar() {
    listaDeAmigos = [];
    limpiarLista("listaAmigos");
    limpiarLista("resultado");
    console.log(listaDeAmigos);
}

// Limpiar la lista de amigos y el resultado
function limpiarLista(idElemento) {
    let elemento = document.getElementById(idElemento);
    while (elemento.firstChild) {
        elemento.removeChild(elemento.firstChild);
    }
}