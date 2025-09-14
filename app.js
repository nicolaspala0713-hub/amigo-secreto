// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


// Lista para almacenar los amigos que el usuario ingrese
let amigosRegistrados = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    const campoNombre = document.getElementById('amigo');
    const nombreAmigo = campoNombre.value.trim();

    // Verificamos que el nombre no esté vacío y que no esté repetido
    if (nombreAmigo && !amigosRegistrados.includes(nombreAmigo)) {
        amigosRegistrados.push(nombreAmigo);
        actualizarListaDeAmigos();
        campoNombre.value = ''; // Limpiar el campo de texto después de agregar
    } else {
        alert("¡Este nombre ya ha sido agregado o no es válido!");
    }
}

// Función para mostrar la lista de amigos en la interfaz
function actualizarListaDeAmigos() {
    const listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = ''; // Limpiamos la lista antes de actualizarla

    amigosRegistrados.forEach((amigo) => {
        const li = document.createElement('li');
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    });
}

// Función para realizar el sorteo de amigo secreto
function sortearAmigo() {
    if (amigosRegistrados.length === 0) {
        alert("¡Primero agrega algunos nombres para realizar el sorteo!");
        return;
    }

    // Selección aleatoria de un amigo de la lista
    const indiceSorteo = Math.floor(Math.random() * amigosRegistrados.length);
    const amigoSorteado = amigosRegistrados[indiceSorteo];

    // Mostrar el resultado del sorteo en la página
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `¡El amigo secreto es: <strong>${amigoSorteado}</strong>!`;
}
