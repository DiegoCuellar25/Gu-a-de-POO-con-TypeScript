class Cancion {
  public titulo: string;
  public genero: string;
  private _autor: string;

  constructor(titulo: string, genero: string) {
    this.titulo = titulo;
    this.genero = genero;
    this._autor = "";
  }

  // Getter para autor
  get autor(): string {
    return this._autor;
  }

  // Setter para autor
  set autor(nombreAutor: string) {
    this._autor = nombreAutor;
  }

  // Método para mostrar datos de la canción
  mostrarDatos(): string {
    return `Título: ${this.titulo} <br> Género: ${this.genero} <br> Autor: ${this._autor || "Desconocido"}`;
  }
}

export default Cancion;
