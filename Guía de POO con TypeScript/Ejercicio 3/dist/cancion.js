class Cancion {
    constructor(titulo, genero) {
        this.titulo = titulo;
        this.genero = genero;
        this._autor = "";
    }
    // Getter para autor
    get autor() {
        return this._autor;
    }
    // Setter para autor
    set autor(nombreAutor) {
        this._autor = nombreAutor;
    }
    // Método para mostrar datos de la canción
    mostrarDatos() {
        return `Título: ${this.titulo} <br> Género: ${this.genero} <br> Autor: ${this._autor || "Desconocido"}`;
    }
}
export default Cancion;
