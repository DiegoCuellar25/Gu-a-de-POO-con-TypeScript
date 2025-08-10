class CabeceraPagina {
  titulo: string;
  color: string;
  fuente: string;
  alineacion: 'izquierda' | 'derecha' | 'centrado';
  defaults: {
    titulo: string;
    color: string;
    fuente: string;
    alineacion: 'izquierda' | 'derecha' | 'centrado';
  };

  constructor(titulo: string, color: string, fuente: string) {
    this.titulo = titulo;
    this.color = color;
    this.fuente = fuente;
    this.alineacion = 'izquierda';
    this.defaults = {
      titulo: 'Mi página interactiva',
      color: '#003366',
      fuente: 'Arial',
      alineacion: 'izquierda',
    };
  }

  obtenerPropiedades() {
    return {
      titulo: this.titulo,
      color: this.color,
      fuente: this.fuente,
      alineacion: this.alineacion,
    };
  }

  definirAlineacion(alineacion: 'izquierda' | 'derecha' | 'centrado') {
    if (['izquierda', 'derecha', 'centrado'].includes(alineacion)) {
      this.alineacion = alineacion;
    }
  }

  cambiarTitulo(nuevoTitulo: string) {
    this.titulo = nuevoTitulo;
  }

  cambiarColor(nuevoColor: string) {
    this.color = nuevoColor;
  }

  cambiarFuente(nuevaFuente: string) {
    this.fuente = nuevaFuente;
  }

  cambiarAlineacion(nuevaAlineacion: 'izquierda' | 'derecha' | 'centrado') {
    this.definirAlineacion(nuevaAlineacion);
  }

  resetear() {
    this.titulo = this.defaults.titulo;
    this.color = this.defaults.color;
    this.fuente = this.defaults.fuente;
    this.alineacion = this.defaults.alineacion;
  }

  obtenerResumen() {
    return `Título: "${this.titulo}", Color: ${this.color}, Fuente: ${this.fuente}, Alineación: ${this.alineacion}`;
  }

  imprimirPropiedades() {
    console.log(this.obtenerResumen());
  }

  mostrarEnHTML(contenedor: HTMLElement) {
    contenedor.innerHTML = '';
    const encabezado = document.createElement('h1');
    encabezado.textContent = this.titulo;
    encabezado.style.color = this.color;
    encabezado.style.fontFamily = this.fuente;

    switch (this.alineacion) {
      case 'izquierda':
        encabezado.style.textAlign = 'left';
        break;
      case 'derecha':
        encabezado.style.textAlign = 'right';
        break;
      case 'centrado':
        encabezado.style.textAlign = 'center';
        break;
    }

    contenedor.appendChild(encabezado);
  }
}

// Código DOM, con aserciones de tipo

window.addEventListener('DOMContentLoaded', () => {
  const tituloInput = document.getElementById('titulo') as HTMLInputElement;
  const colorInput = document.getElementById('color') as HTMLInputElement;
  const fuenteSelect = document.getElementById('fuente') as HTMLSelectElement;
  const alineacionSelect = document.getElementById('alineacion') as HTMLSelectElement;
  const previewDiv = document.getElementById('preview')!;
  const resumenDiv = document.getElementById('resumen')!;
  const btnReset = document.getElementById('btnReset')!;

  const cabecera = new CabeceraPagina(
    tituloInput.value,
    colorInput.value,
    fuenteSelect.value
  );
  cabecera.definirAlineacion(alineacionSelect.value as 'izquierda' | 'derecha' | 'centrado');

  function actualizarVista() {
    cabecera.cambiarTitulo(tituloInput.value);
    cabecera.cambiarColor(colorInput.value);
    cabecera.cambiarFuente(fuenteSelect.value);
    cabecera.cambiarAlineacion(alineacionSelect.value as 'izquierda' | 'derecha' | 'centrado');
    cabecera.imprimirPropiedades();
    cabecera.mostrarEnHTML(previewDiv);
    resumenDiv.textContent = cabecera.obtenerResumen();
  }

  tituloInput.addEventListener('input', actualizarVista);
  colorInput.addEventListener('input', actualizarVista);
  fuenteSelect.addEventListener('change', actualizarVista);
  alineacionSelect.addEventListener('change', actualizarVista);

  btnReset.addEventListener('click', () => {
    cabecera.resetear();

    tituloInput.value = cabecera.titulo;
    colorInput.value = cabecera.color;
    fuenteSelect.value = cabecera.fuente;
    alineacionSelect.value = cabecera.alineacion;

    actualizarVista();
  });

  actualizarVista();
});
