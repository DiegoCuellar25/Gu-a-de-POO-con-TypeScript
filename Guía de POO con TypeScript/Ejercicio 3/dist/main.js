import Cancion from './cancion';
window.onload = () => {
    const tituloInput = document.getElementById('titulo');
    const generoInput = document.getElementById('genero');
    const autorInput = document.getElementById('autor');
    const btnMostrar = document.getElementById('btnMostrar');
    const resultadoDiv = document.getElementById('resultado');
    btnMostrar.addEventListener('click', () => {
        const cancion = new Cancion(tituloInput.value, generoInput.value);
        cancion.autor = autorInput.value;
        resultadoDiv.innerHTML = cancion.mostrarDatos();
    });
};
