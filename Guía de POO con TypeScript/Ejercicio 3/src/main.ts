import Cancion from './cancion';

window.onload = () => {
  const tituloInput = document.getElementById('titulo') as HTMLInputElement;
  const generoInput = document.getElementById('genero') as HTMLInputElement;
  const autorInput = document.getElementById('autor') as HTMLInputElement;
  const btnMostrar = document.getElementById('btnMostrar')!;
  const resultadoDiv = document.getElementById('resultado')!;

  btnMostrar.addEventListener('click', () => {
    const cancion = new Cancion(tituloInput.value, generoInput.value);
    cancion.autor = autorInput.value;

    resultadoDiv.innerHTML = cancion.mostrarDatos();
  });
};
